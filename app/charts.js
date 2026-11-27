// Grafik canvas buatan tangan untuk Kantong Keluarga: donat, batang
// horizontal, dan garis. Semua digambar dari data, tanpa pustaka luar.
// Setiap fungsi menggambar ke <canvas> yang sudah ada di halaman.

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  const height = heightCss;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function textColor() {
  return '#3d3a33';
}

function fmtShort(n) {
  if (n >= 1000000) return 'Rp' + (Math.round(n / 100000) / 10).toString().replace('.', ',') + ' jt';
  if (n >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return 'Rp' + n;
}

// Donat: items = [{ label, value, color }]. Mengembalikan legenda HTML.
export function drawDonut(canvas, items) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const total = items.reduce((s, it) => s + it.value, 0);
  const cx = width / 2;
  const cy = height / 2;
  const rOuter = Math.min(width, height) / 2 - 14;
  const rInner = rOuter * 0.58;
  if (total <= 0) {
    ctx.fillStyle = '#d8d2c4';
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  let start = -Math.PI / 2;
  for (const it of items) {
    const sweep = (it.value / total) * Math.PI * 2;
    ctx.fillStyle = it.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, start, start + sweep);
    ctx.closePath();
    ctx.fill();
    start += sweep;
  }
  ctx.fillStyle = '#fdfbf6';
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = textColor();
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillText('Total', cx, cy - 8);
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(fmtShort(total), cx, cy + 14);
}

// Batang horizontal: items = [{ label, value, color }], diurutkan menurun.
// Di layar sempit label dipersingkat dengan elipsis agar tidak terpotong.
export function drawHbars(canvas, items) {
  const rowH = 34;
  const { ctx, width, height } = setupCanvas(canvas, Math.max(120, items.length * rowH + 10));
  const max = Math.max(...items.map((it) => it.value), 1);
  const narrow = width < 500;
  const labelW = narrow ? 104 : 150;
  const valueW = narrow ? 76 : 92;
  const barX = labelW;
  const barW = width - labelW - valueW - 8;
  ctx.font = (narrow ? 11 : 13) + 'px system-ui, sans-serif';
  const shortLabel = (label) => {
    let s = label;
    while (s.length > 1 && ctx.measureText(s + '…').width > labelW - 10) s = s.slice(0, -1);
    return s === label ? s : s + '…';
  };
  items.forEach((it, i) => {
    const y = 8 + i * rowH;
    ctx.fillStyle = textColor();
    ctx.textAlign = 'right';
    ctx.fillText(shortLabel(it.label), labelW - 10, y + 15);
    const w = Math.max(2, (it.value / max) * barW);
    ctx.fillStyle = '#e9e2d2';
    ctx.fillRect(barX, y, barW, 20);
    ctx.fillStyle = it.color;
    ctx.fillRect(barX, y, w, 20);
    ctx.fillStyle = textColor();
    ctx.textAlign = 'left';
    ctx.fillText(fmtShort(it.value), barX + w + 8, y + 15);
  });
}

// Garis tren: labels = ['Sep','Okt','Nov'], series = [{ label, values, color }].
export function drawLine(canvas, labels, series) {
  const { ctx, width, height } = setupCanvas(canvas, 240);
  const padL = 64;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all, 1);
  const min = 0;
  const x = (i) => padL + (i / (labels.length - 1)) * plotW;
  const y = (v) => padT + plotH - ((v - min) / (max - min)) * plotH;
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = '#8a8378';
  ctx.textAlign = 'right';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    ctx.strokeStyle = '#e9e2d2';
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(width - padR, gy);
    ctx.stroke();
    ctx.fillText(fmtShort(v), padL - 8, gy + 4);
  }
  ctx.fillStyle = textColor();
  ctx.textAlign = 'center';
  labels.forEach((lb, i) => ctx.fillText(lb, x(i), height - 10));
  for (const s of series) {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    s.values.forEach((v, i) => {
      if (i === 0) ctx.moveTo(x(i), y(v));
      else ctx.lineTo(x(i), y(v));
    });
    ctx.stroke();
    ctx.fillStyle = s.color;
    s.values.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(x(i), y(v), 4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.lineWidth = 1;
  }
  // Legenda di atas grafik.
  ctx.textAlign = 'left';
  let lx = padL;
  ctx.font = '13px system-ui, sans-serif';
  for (const s of series) {
    ctx.fillStyle = s.color;
    ctx.fillRect(lx, 2, 12, 12);
    ctx.fillStyle = textColor();
    ctx.fillText(s.label, lx + 18, 13);
    lx += 18 + ctx.measureText(s.label).width + 24;
  }
}
