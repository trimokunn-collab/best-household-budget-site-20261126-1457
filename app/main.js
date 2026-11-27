// Kantong Keluarga: router hash, state, perhitungan, dan event handler.
// Semua angka dihitung dari data (data.js) + edit pengguna (localStorage).
// window.__shotReady false saat render, true setelah halaman + grafik jadi.

import { BUDGETS, CATEGORIES, GOALS, MONTHS, MONTH_ORDER } from './data.js';
import { drawDonut, drawHbars, drawLine } from './charts.js';
import { anggaran, home, missing, pengeluaran, tabungan, tips } from './views.js';

const app = document.getElementById('app');
const STORE_KEY = 'kantong-keluarga-v1';
const DEFAULT_MONTH = '2026-11';

const state = { month: DEFAULT_MONTH, filter: 'all', search: '', sort: 'date-desc' };

let edits = {};
try {
  edits = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {};
} catch {
  edits = {};
}

function saveEdits() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(edits));
  } catch {
    // Penyimpanan tidak tersedia (mode privat dsb.) — edit tetap berlaku
    // selama halaman terbuka.
  }
}

function monthEdits(month) {
  if (!edits[month]) edits[month] = {};
  return edits[month];
}

function normalizeTx(t) {
  if (Array.isArray(t)) return { date: t[0], name: t[1], category: t[2], amount: t[3] };
  return { date: t.date, name: t.name, category: t.category, amount: t.amount };
}

function catLabel(id) {
  const found = CATEGORIES.find((k) => k.id === id);
  return found ? found.label : id;
}

// Menghitung semua angka untuk satu bulan dari data + edit pengguna.
function compute(month) {
  const base = MONTHS[month];
  const e = edits[month] || {};
  const income = e.income || base.income;
  const transactions = (e.transactions || base.transactions).map(normalizeTx);
  const budgets = { ...BUDGETS, ...(e.budgets || {}) };
  const incomeTotal = income.reduce((s, r) => s + (Number(r.amount) || 0), 0);
  const byCategory = CATEGORIES.map((k) => {
    const actual = transactions.filter((t) => t.category === k.id).reduce((s, t) => s + (Number(t.amount) || 0), 0);
    return { ...k, actual, budget: budgets[k.id] || 0 };
  });
  const expenseTotal = byCategory.reduce((s, k) => s + k.actual, 0);
  const budgetTotal = byCategory.reduce((s, k) => s + k.budget, 0);
  const remaining = incomeTotal - expenseTotal;
  const needs = byCategory.filter((k) => k.group === 'kebutuhan').reduce((s, k) => s + k.actual, 0);
  const wants = byCategory.filter((k) => k.group === 'keinginan').reduce((s, k) => s + k.actual, 0);
  const txWithLabel = transactions.map((t) => ({ ...t, categoryLabel: catLabel(t.category) }));
  const trend = MONTH_ORDER.map((m) => {
    const b = MONTHS[m];
    const em = edits[m] || {};
    const inc = (em.income || b.income).reduce((s, r) => s + (Number(r.amount) || 0), 0);
    const exp = (em.transactions || b.transactions)
      .map(normalizeTx)
      .reduce((s, t) => s + (Number(t.amount) || 0), 0);
    return { month: m, income: inc, expense: exp };
  });
  return {
    month,
    income,
    incomeRows: income.length,
    incomeTotal,
    transactions: txWithLabel,
    byCategory,
    expenseTotal,
    budgetTotal,
    remaining,
    saveRate: incomeTotal > 0 ? (remaining / incomeTotal) * 100 : 0,
    needsPct: incomeTotal > 0 ? (needs / incomeTotal) * 100 : 0,
    wantsPct: incomeTotal > 0 ? (wants / incomeTotal) * 100 : 0,
    txCount: transactions.length,
    trend,
    filter: state.filter,
    search: state.search,
    sort: state.sort,
    goalMonthly: edits.goalMonthly || {},
  };
}

function filteredTransactions(c) {
  let list = c.transactions;
  if (c.filter !== 'all') list = list.filter((t) => t.category === c.filter);
  const q = c.search.trim().toLowerCase();
  if (q) list = list.filter((t) => t.name.toLowerCase().includes(q));
  const sorted = [...list];
  if (c.sort === 'date-asc') sorted.sort((a, b) => (a.date < b.date ? -1 : 1));
  else if (c.sort === 'date-desc') sorted.sort((a, b) => (a.date > b.date ? -1 : 1));
  else if (c.sort === 'amount-asc') sorted.sort((a, b) => a.amount - b.amount);
  else if (c.sort === 'amount-desc') sorted.sort((a, b) => b.amount - a.amount);
  return sorted;
}

function setNav(route) {
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === route);
  });
}

function drawCharts(route, c) {
  if (route === '') {
    const donut = document.getElementById('chart-donut');
    if (donut) drawDonut(donut, c.byCategory.map((k) => ({ label: k.label, value: k.actual, color: k.color })));
    const trend = document.getElementById('chart-trend');
    if (trend) {
      drawLine(
        trend,
        ['Sep 2026', 'Okt 2026', 'Nov 2026'],
        [
          { label: 'Pemasukan', values: c.trend.map((t) => t.income), color: '#2e7d4f' },
          { label: 'Pengeluaran', values: c.trend.map((t) => t.expense), color: '#b03a5b' },
        ],
      );
    }
  }
  if (route === 'pengeluaran') {
    const bars = document.getElementById('chart-bars');
    if (bars) {
      drawHbars(
        bars,
        [...c.byCategory].sort((a, b) => b.actual - a.actual).map((k) => ({ label: k.label, value: k.actual, color: k.color })),
      );
    }
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = hash.replace(/^#\/?/, '').split('/')[0];
  const c = compute(state.month);
  let title = 'Kantong Keluarga';
  if (route === '') {
    app.innerHTML = home(c);
    title = 'Kantong Keluarga — Beranda';
  } else if (route === 'anggaran') {
    app.innerHTML = anggaran(c);
    title = 'Anggaran — Kantong Keluarga';
  } else if (route === 'pengeluaran') {
    c.filteredTx = filteredTransactions(c);
    c.filteredTotal = c.filteredTx.reduce((s, t) => s + t.amount, 0);
    app.innerHTML = pengeluaran(c);
    title = 'Pengeluaran — Kantong Keluarga';
  } else if (route === 'tabungan') {
    app.innerHTML = tabungan(c);
    title = 'Tabungan — Kantong Keluarga';
  } else if (route === 'tips') {
    app.innerHTML = tips();
    title = 'Tips Hemat — Kantong Keluarga';
  } else {
    app.innerHTML = missing();
    title = 'Tidak ditemukan — Kantong Keluarga';
  }
  document.title = title;
  setNav(route === 'anggaran' || route === 'pengeluaran' || route === 'tabungan' || route === 'tips' ? route : '');
  drawCharts(route, c);
  attachHandlers(route, c);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function attachHandlers(route, c) {
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      state.month = monthSelect.value;
      render();
    });
  }

  if (route === 'anggaran') {
    document.querySelectorAll('[data-income-name]').forEach((input) => {
      input.addEventListener('change', () => {
        const i = Number(input.dataset.incomeName);
        const e = monthEdits(c.month);
        e.income = c.income.map((r) => ({ ...r }));
        e.income[i].name = input.value.trim() || e.income[i].name;
        saveEdits();
        render();
      });
    });
    document.querySelectorAll('[data-income-amount]').forEach((input) => {
      input.addEventListener('change', () => {
        const i = Number(input.dataset.incomeAmount);
        const e = monthEdits(c.month);
        e.income = c.income.map((r) => ({ ...r }));
        e.income[i].amount = Math.max(0, Number(input.value) || 0);
        saveEdits();
        render();
      });
    });
    document.querySelectorAll('[data-budget]').forEach((input) => {
      input.addEventListener('change', () => {
        const e = monthEdits(c.month);
        e.budgets = { ...(e.budgets || {}), ...Object.fromEntries(c.byCategory.map((k) => [k.id, k.budget])) };
        e.budgets[input.dataset.budget] = Math.max(0, Number(input.value) || 0);
        saveEdits();
        render();
      });
    });
    const form = document.getElementById('add-tx');
    if (form) {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const data = new FormData(form);
        const amount = Number(data.get('amount')) || 0;
        if (amount <= 0) return;
        const e = monthEdits(c.month);
        e.transactions = c.transactions.map((t) => ({ ...t }));
        e.transactions.push({
          date: String(data.get('date') || '2026-11-24'),
          name: String(data.get('name') || '').trim() || 'Transaksi baru',
          category: String(data.get('category') || 'lainnya'),
          amount,
        });
        saveEdits();
        render();
      });
    }
    document.querySelectorAll('[data-delete-tx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.deleteTx);
        const e = monthEdits(c.month);
        e.transactions = c.transactions.map((t) => ({ ...t }));
        e.transactions.splice(i, 1);
        saveEdits();
        render();
      });
    });
    const reset = document.getElementById('reset-data');
    if (reset) {
      reset.addEventListener('click', () => {
        delete edits[c.month];
        saveEdits();
        render();
      });
    }
  }

  if (route === 'pengeluaran') {
    const cat = document.getElementById('filter-category');
    if (cat) cat.addEventListener('change', () => { state.filter = cat.value; render(); });
    const search = document.getElementById('filter-search');
    if (search) search.addEventListener('change', () => { state.search = search.value; render(); });
    const sort = document.getElementById('filter-sort');
    if (sort) sort.addEventListener('change', () => { state.sort = sort.value; render(); });
  }

  if (route === 'tabungan') {
    document.querySelectorAll('[data-goal-monthly]').forEach((input) => {
      input.addEventListener('change', () => {
        if (!edits.goalMonthly) edits.goalMonthly = {};
        GOALS.forEach((g) => {
          if (edits.goalMonthly[g.id] === undefined) edits.goalMonthly[g.id] = g.monthly;
        });
        edits.goalMonthly[input.dataset.goalMonthly] = Math.max(0, Number(input.value) || 0);
        saveEdits();
        render();
      });
    });
  }
}

window.addEventListener('hashchange', render);
render();
