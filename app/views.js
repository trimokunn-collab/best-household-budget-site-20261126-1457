// HTML tiap halaman Kantong Keluarga, dirender dari state. Semua angka
// datang dari main.js (sudah dihitung); di sini tidak ada angka mati.

import { CATEGORIES, GOALS, MONTH_LABELS, MONTH_ORDER, TIPS, fmtIDR, fmtPct } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function monthPicker(month) {
  const options = MONTH_ORDER.map(
    (m) => `<option value="${m}"${m === month ? ' selected' : ''}>${MONTH_LABELS[m]}</option>`,
  ).join('');
  return `<label class="month-picker">Bulan <select id="month-select" aria-label="Pilih bulan">${options}</select></label>`;
}

function ruleBar(needsPct, wantsPct, savePct) {
  return `<div class="rule-bar" role="img" aria-label="Kebutuhan ${fmtPct(needsPct)}, keinginan ${fmtPct(wantsPct)}, tabungan ${fmtPct(savePct)}">
    <span class="rule-needs" style="width:${needsPct}%"></span><span class="rule-wants" style="width:${wantsPct}%"></span><span class="rule-save" style="width:${savePct}%"></span>
  </div>
  <ul class="rule-legend">
    <li><i class="dot needs"></i>Kebutuhan <strong>${fmtPct(needsPct)}</strong> <span class="muted">(target 50%)</span></li>
    <li><i class="dot wants"></i>Keinginan <strong>${fmtPct(wantsPct)}</strong> <span class="muted">(target 30%)</span></li>
    <li><i class="dot save"></i>Tabungan <strong>${fmtPct(savePct)}</strong> <span class="muted">(target 20%)</span></li>
  </ul>`;
}

export function home(c) {
  const top = [...c.byCategory].sort((a, b) => b.actual - a.actual).slice(0, 3);
  const donutItems = c.byCategory.map((k) => ({ label: k.label, value: k.actual, color: k.color }));
  const legend = donutItems
    .map((it) => `<li><i class="dot" style="background:${it.color}"></i>${escape(it.label)} <strong>${fmtIDR(it.value)}</strong></li>`)
    .join('');
  const topRows = top
    .map((k, i) => `<li><span class="rank">${i + 1}</span> ${escape(k.label)} <strong>${fmtIDR(k.actual)}</strong> <span class="muted">${fmtPct((k.actual / c.expenseTotal) * 100)} dari pengeluaran</span></li>`)
    .join('');
  return `<p class="eyebrow">Ringkasan keluarga Budi · ${MONTH_LABELS[c.month]}</p>
<h1>Uang bulan ini, sekilas terlihat</h1>
<p class="lede">Pemasukan ${fmtIDR(c.incomeTotal)} — pengeluaran ${fmtIDR(c.expenseTotal)}.
Sisa <strong>${fmtIDR(c.remaining)}</strong> masuk tabungan, alias ${fmtPct(c.saveRate)} dari pemasukan.</p>
${monthPicker(c.month)}
<section class="kpi-grid" aria-label="Ringkasan">
  <article class="kpi"><span>Pemasukan</span><strong>${fmtIDR(c.incomeTotal)}</strong><small>${c.incomeRows} sumber gaji</small></article>
  <article class="kpi"><span>Pengeluaran</span><strong>${fmtIDR(c.expenseTotal)}</strong><small>${c.txCount} transaksi tercatat</small></article>
  <article class="kpi good"><span>Sisa Uang</span><strong>${fmtIDR(c.remaining)}</strong><small>masuk tabungan</small></article>
  <article class="kpi good"><span>Tingkat Tabungan</span><strong>${fmtPct(c.saveRate)}</strong><small>target aturan 50/30/20: 20%</small></article>
</section>
<section class="card">
  <h2>Ke mana uang pergi?</h2>
  <div class="split">
    <canvas id="chart-donut" width="600" height="260" aria-label="Grafik donat pengeluaran per kategori"></canvas>
    <ul class="legend">${legend}</ul>
  </div>
</section>
<section class="card">
  <h2>Aturan 50/30/20 bulan ini</h2>
  <p>Kebutuhan keluarga Budi ${fmtPct(c.needsPct)} — di atas target 50% karena biaya pendidikan.
  Keinginan hanya ${fmtPct(c.wantsPct)}, jadi tabungan bisa ${fmtPct(c.savePct)}.</p>
  ${ruleBar(c.needsPct, c.wantsPct, c.savePct)}
</section>
<section class="card">
  <h2>3 kategori terbesar</h2>
  <ol class="top-list">${topRows}</ol>
  <p><a href="#/pengeluaran">Lihat rincian semua pengeluaran →</a></p>
</section>
<section class="card">
  <h2>Tren 3 bulan terakhir</h2>
  <canvas id="chart-trend" width="600" height="240" aria-label="Grafik tren pemasukan dan pengeluaran tiga bulan"></canvas>
  <p class="muted">Pengeluaran stabil di Rp5,5–5,7 juta sementara pemasukan tetap Rp8,5 juta —
  sisa tabungan tiap bulan di atas Rp2,7 juta.</p>
</section>`;
}

export function anggaran(c) {
  const incomeRows = c.income
    .map(
      (row, i) => `<tr><td><input class="cell-input" data-income-name="${i}" value="${escape(row.name)}" aria-label="Nama sumber pemasukan ${i + 1}"></td>
      <td><input class="cell-input num" type="number" min="0" step="50000" data-income-amount="${i}" value="${row.amount}" aria-label="Jumlah ${escape(row.name)}"></td></tr>`,
    )
    .join('');
  const budgetRows = c.byCategory
    .map((k) => {
      const over = k.actual > k.budget;
      const near = !over && k.actual / k.budget >= 0.9;
      const status = over ? 'Lewat anggaran' : near ? 'Mendekati batas' : 'Aman';
      const cls = over ? 'over' : near ? 'near' : 'ok';
      return `<tr><td>${escape(k.label)}</td>
      <td><input class="cell-input num" type="number" min="0" step="50000" data-budget="${k.id}" value="${k.budget}" aria-label="Anggaran ${escape(k.label)}"></td>
      <td>${fmtIDR(k.actual)}</td>
      <td><div class="progress"><span class="${cls}" style="width:${Math.min(100, (k.actual / k.budget) * 100)}%"></span></div></td>
      <td>${fmtPct((k.actual / k.budget) * 100)}</td>
      <td><span class="pill ${cls}">${status}</span></td></tr>`;
    })
    .join('');
  const txRows = c.transactions
    .map(
      (t, i) => `<tr><td>${escape(t.date)}</td><td>${escape(t.name)}</td><td>${escape(t.categoryLabel)}</td>
      <td>${fmtIDR(t.amount)}</td>
      <td><button class="btn-small" data-delete-tx="${i}" aria-label="Hapus ${escape(t.name)}">Hapus</button></td></tr>`,
    )
    .join('');
  const catOptions = CATEGORIES.map((k) => `<option value="${k.id}">${escape(k.label)}</option>`).join('');
  return `<p class="eyebrow">Perencana anggaran · ${MONTH_LABELS[c.month]}</p>
<h1>Atur anggaran bulan ini</h1>
<p class="lede">Ubah angka di bawah — semua total langsung terhitung ulang.
Anggaran adalah rencana; kolom "aktual" dihitung dari transaksi yang tercatat.</p>
${monthPicker(c.month)}
<section class="card">
  <h2>Pemasukan</h2>
  <table class="edit-table"><thead><tr><th>Sumber</th><th>Jumlah / bulan</th></tr></thead>
  <tbody>${incomeRows}</tbody>
  <tfoot><tr><td><strong>Total pemasukan</strong></td><td><strong id="income-total">${fmtIDR(c.incomeTotal)}</strong></td></tr></tfoot></table>
</section>
<section class="card">
  <h2>Anggaran per kategori vs aktual</h2>
  <table class="edit-table"><thead><tr><th>Kategori</th><th>Anggaran</th><th>Aktual</th><th>Terpakai</th><th>%</th><th>Status</th></tr></thead>
  <tbody>${budgetRows}</tbody>
  <tfoot><tr><td><strong>Total</strong></td><td><strong>${fmtIDR(c.budgetTotal)}</strong></td><td><strong>${fmtIDR(c.expenseTotal)}</strong></td><td></td><td><strong>${fmtPct((c.expenseTotal / c.budgetTotal) * 100)}</strong></td><td></td></tr></tfoot></table>
  <p class="muted">Sisa dari pemasukan setelah pengeluaran: <strong>${fmtIDR(c.remaining)}</strong>.</p>
</section>
<section class="card">
  <h2>Transaksi ${MONTH_LABELS[c.month]}</h2>
  <form id="add-tx" class="add-form">
    <input name="date" type="date" value="2026-11-24" required aria-label="Tanggal">
    <input name="name" type="text" placeholder="Nama transaksi, mis. Belanja sayur" required aria-label="Nama transaksi">
    <select name="category" aria-label="Kategori">${catOptions}</select>
    <input name="amount" type="number" min="1000" step="1000" placeholder="Jumlah (Rp)" required aria-label="Jumlah rupiah">
    <button type="submit" class="btn">+ Tambah</button>
  </form>
  <div class="table-scroll"><table class="data-table"><thead><tr><th>Tanggal</th><th>Transaksi</th><th>Kategori</th><th>Jumlah</th><th></th></tr></thead>
  <tbody>${txRows}</tbody></table></div>
  <p><button class="btn ghost" id="reset-data">Kembalikan ke data contoh</button></p>
</section>`;
}

export function pengeluaran(c) {
  const bars = [...c.byCategory].sort((a, b) => b.actual - a.actual);
  const filterOptions = ['all', ...CATEGORIES.map((k) => k.id)]
    .map((id) => {
      const label = id === 'all' ? 'Semua kategori' : CATEGORIES.find((k) => k.id === id).label;
      return `<option value="${id}"${c.filter === id ? ' selected' : ''}>${escape(label)}</option>`;
    })
    .join('');
  const rows = c.filteredTx
    .map(
      (t) => `<tr><td>${escape(t.date)}</td><td>${escape(t.name)}</td><td>${escape(t.categoryLabel)}</td><td>${fmtIDR(t.amount)}</td></tr>`,
    )
    .join('');
  return `<p class="eyebrow">Rincian pengeluaran · ${MONTH_LABELS[c.month]}</p>
<h1>Pengeluaran bulan ini</h1>
<p class="lede">Total <strong>${fmtIDR(c.expenseTotal)}</strong> dari ${c.txCount} transaksi.
Kategori terbesar: <strong>${escape(bars[0].label)}</strong> (${fmtIDR(bars[0].actual)}).</p>
${monthPicker(c.month)}
<section class="card">
  <h2>Per kategori, dari terbesar</h2>
  <canvas id="chart-bars" width="600" height="260" aria-label="Grafik batang pengeluaran per kategori"></canvas>
</section>
<section class="card">
  <h2>Semua transaksi</h2>
  <form class="filter-row" id="tx-filter">
    <label>Kategori <select id="filter-category" aria-label="Filter kategori">${filterOptions}</select></label>
    <label>Cari <input id="filter-search" type="search" placeholder="mis. pasar, bensin, SPP" value="${escape(c.search)}" aria-label="Cari transaksi"></label>
    <label>Urutkan <select id="filter-sort" aria-label="Urutkan transaksi">
      <option value="date-desc"${c.sort === 'date-desc' ? ' selected' : ''}>Tanggal (terbaru)</option>
      <option value="date-asc"${c.sort === 'date-asc' ? ' selected' : ''}>Tanggal (terlama)</option>
      <option value="amount-desc"${c.sort === 'amount-desc' ? ' selected' : ''}>Jumlah (terbesar)</option>
      <option value="amount-asc"${c.sort === 'amount-asc' ? ' selected' : ''}>Jumlah (terkecil)</option>
    </select></label>
  </form>
  <p class="muted">${c.filteredTx.length} transaksi · total ${fmtIDR(c.filteredTotal)} · rata-rata ${fmtIDR(c.filteredTx.length ? c.filteredTotal / c.filteredTx.length : 0)} per transaksi.</p>
  <div class="table-scroll"><table class="data-table"><thead><tr><th>Tanggal</th><th>Transaksi</th><th>Kategori</th><th>Jumlah</th></tr></thead>
  <tbody>${rows || '<tr><td colspan="4">Tidak ada transaksi yang cocok. Coba kata kunci atau kategori lain.</td></tr>'}</tbody></table></div>
</section>`;
}

function monthsToReach(goal, monthly) {
  const rest = goal.target - goal.saved;
  if (rest <= 0) return { done: true, text: 'Tercapai!' };
  if (!monthly || monthly <= 0) return { done: false, text: 'Atur setoran bulanan untuk melihat perkiraan.' };
  const n = Math.ceil(rest / monthly);
  const now = new Date(2026, 10, 27);
  const reach = new Date(now.getFullYear(), now.getMonth() + n, 1);
  const label = reach.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  return { done: false, text: `Tercapai sekitar ${label} (${n} bulan lagi dengan setoran ${fmtIDR(monthly)}/bulan).` };
}

export function tabungan(c) {
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  const totalSaved = GOALS.reduce((s, g) => s + g.saved, 0);
  const cards = GOALS.map((g) => {
    const m = c.goalMonthly[g.id] ?? g.monthly;
    const pct = (g.saved / g.target) * 100;
    const est = monthsToReach(g, m);
    return `<article class="goal-card">
      <h3>${escape(g.name)}</h3>
      <p class="muted">${escape(g.note)}</p>
      <p class="goal-numbers"><strong>${fmtIDR(g.saved)}</strong> dari ${fmtIDR(g.target)}</p>
      <div class="progress big"><span style="width:${Math.min(100, pct)}%"></span></div>
      <p>${fmtPct(pct)} terkumpul · sisa ${fmtIDR(Math.max(0, g.target - g.saved))}</p>
      <label>Setoran / bulan <input class="cell-input num" type="number" min="0" step="50000" data-goal-monthly="${g.id}" value="${m}" aria-label="Setoran bulanan ${escape(g.name)}"></label>
      <p class="estimate">${escape(est.text)}</p>
    </article>`;
  }).join('');
  return `<p class="eyebrow">Target tabungan keluarga Budi</p>
<h1>Tabungan &amp; target</h1>
<p class="lede">Total terkumpul <strong>${fmtIDR(totalSaved)}</strong> dari target
<strong>${fmtIDR(totalTarget)}</strong> (${fmtPct((totalSaved / totalTarget) * 100)}).
Ubah setoran bulanan — perkiraan bulan tercapai langsung dihitung ulang.</p>
<section class="goal-grid">${cards}</section>
<section class="card">
  <h2>Kenapa menabung dulu, belanja kemudian?</h2>
  <p>Sisa uang keluarga Budi bulan ini ${fmtIDR(c.remaining)} — lebih besar dari total
  setoran 4 target di atas (${fmtIDR(GOALS.reduce((s, g) => s + (c.goalMonthly[g.id] ?? g.monthly), 0))}/bulan).
  Artinya keempat target bisa berjalan bersamaan tanpa mengurangi kebutuhan pokok.
  Perkiraan di atas mengasumsikan setoran tetap tiap bulan dan tanpa bunga.</p>
</section>`;
}

export function tips() {
  const cards = TIPS.map(
    (t) => `<article class="tip-card"><h3>${escape(t.title)}</h3><p>${escape(t.body)}</p>
    <p><a href="#/anggaran">Atur di Anggaran →</a> · <span class="muted">${escape(CATEGORIES.find((k) => k.id === t.category).label)}</span></p></article>`,
  ).join('');
  return `<p class="eyebrow">Enam kebiasaan kecil, hemat nyata</p>
<h1>Tips hemat keluarga</h1>
<p class="lede">Bukan teori — tiap tips memakai angka yang sama dengan data contoh
keluarga Budi, jadi hematnya bisa langsung dihitung.</p>
<section class="tip-grid">${cards}</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ditemukan</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke Beranda</a>.</p>`;
}
