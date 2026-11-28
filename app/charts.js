// Canvas charts for NusaData. Plain 2D canvas, no library: the whole
// chart code is ours, it draws from the data in data.js, and every chart
// ships with its numbers as a table toggle. HiDPI aware, redraws on resize.

const INK = '#1a2b3c';
const MUTED = '#5b6b7a';
const TEAL = '#0e7c6b';
const AMBER = '#e8a317';
const NAVY = '#0c2d48';
const GRID = '#dbe3ea';
const NEG = '#b3402e';

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function niceTicks(min, max, count = 4) {
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  const raw = span / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = step * mag;
  const lo = Math.floor(min / size) * size;
  const hi = Math.ceil(max / size) * size;
  const ticks = [];
  for (let v = lo; v <= hi + size / 2; v += size) ticks.push(v);
  return { ticks, lo, hi };
}

function drawAxes(ctx, pad, w, h, ticks, lo, hi, formatTick) {
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (const t of ticks) {
    const y = pad.t + ((hi - t) / (hi - lo)) * (h - pad.t - pad.b);
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(w - pad.r, y);
    ctx.stroke();
    ctx.fillText(formatTick(t), pad.l - 8, y);
  }
  ctx.strokeStyle = '#9fb0be';
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, h - pad.b);
  ctx.stroke();
}

// Line chart with labelled points. values may be negative.
export function lineChart(canvas, years, values, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 52, r: 14, t: 14, b: 26 };
  const min = Math.min(...values, 0);
  const max = Math.max(...values);
  const { ticks, lo, hi } = niceTicks(min, max);
  const fmtTick = opts.formatTick || ((v) => String(v));
  drawAxes(ctx, pad, w, h, ticks, lo, hi, fmtTick);
  const x = (i) => pad.l + (i / (years.length - 1)) * (w - pad.l - pad.r);
  const y = (v) => pad.t + ((hi - v) / (hi - lo)) * (h - pad.t - pad.b);
  // Zero line, heavier, when the series crosses zero.
  if (lo < 0 && hi > 0) {
    ctx.strokeStyle = '#9fb0be';
    ctx.beginPath();
    ctx.moveTo(pad.l, y(0));
    ctx.lineTo(w - pad.r, y(0));
    ctx.stroke();
  }
  ctx.strokeStyle = opts.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.font = 'bold 11px system-ui, sans-serif';
  const tickYs = ticks.map((t) => y(t));
  values.forEach((v, i) => {
    ctx.fillStyle = v < 0 ? NEG : opts.color || TEAL;
    ctx.beginPath();
    ctx.arc(x(i), y(v), 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    // Edge labels are anchored inward so a label never collides with the
    // y-axis ticks (left edge) or the canvas edge (right edge). A label
    // sitting within 14px of a tick line drops below its point instead,
    // so it can never sit on top of the tick text (e.g. -2,07% vs -2%).
    const nearTick = tickYs.some((ty) => Math.abs(y(v) - ty) < 14);
    const ly = nearTick && (i === 0 || i === values.length - 1) ? y(v) + 18 : y(v) - 10;
    if (i === 0) {
      ctx.textAlign = 'left';
      ctx.fillText(opts.formatValue(v), x(i) + 8, ly);
    } else if (i === values.length - 1) {
      ctx.textAlign = 'right';
      ctx.fillText(opts.formatValue(v), x(i) - 8, ly);
    } else {
      ctx.textAlign = 'center';
      ctx.fillText(opts.formatValue(v), x(i), y(v) - 10);
    }
  });
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'center';
  years.forEach((yr, i) => ctx.fillText(String(yr), x(i), h - 8));
}

// Vertical bar chart. Negative values draw below the zero line.
export function barChart(canvas, labels, values, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 52, r: 14, t: 22, b: 26 };
  const min = Math.min(...values, 0);
  const max = Math.max(...values);
  const { ticks, lo, hi } = niceTicks(min, max);
  const fmtTick = opts.formatTick || ((v) => String(v));
  drawAxes(ctx, pad, w, h, ticks, lo, hi, fmtTick);
  const slot = (w - pad.l - pad.r) / labels.length;
  const barW = Math.min(52, slot * 0.62);
  const y = (v) => pad.t + ((hi - v) / (hi - lo)) * (h - pad.t - pad.b);
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  values.forEach((v, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const y0 = y(0);
    const yv = y(v);
    ctx.fillStyle = v < 0 ? NEG : opts.color || TEAL;
    ctx.fillRect(cx - barW / 2, Math.min(y0, yv), barW, Math.abs(yv - y0));
    ctx.fillStyle = INK;
    ctx.fillText(opts.formatValue(v), cx, v < 0 ? yv + 14 : yv - 8);
  });
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  labels.forEach((lb, i) => {
    const cx = pad.l + slot * i + slot / 2;
    ctx.fillText(lb, cx, h - 8);
  });
}

// Horizontal bar chart for ranked lists (provinces, exports). The label
// column adapts to the longest label (up to 45% of the canvas width) and
// any label still too long is ellipsised, so a long name can never be
// clipped by the canvas edge or run into the bars.
export function hbarChart(canvas, labels, values, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const max = Math.max(...values);
  const slot = (h - 16) / labels.length;
  const barH = Math.min(26, slot * 0.55);
  ctx.font = '12px system-ui, sans-serif';
  let need = 0;
  for (const lb of labels) need = Math.max(need, ctx.measureText(lb).width);
  const pad = { l: Math.min(Math.ceil(need) + 16, Math.floor(w * 0.45), 260), r: 64, t: 8, b: 8 };
  const fitLabel = (lb) => {
    const maxW = pad.l - 16;
    if (ctx.measureText(lb).width <= maxW) return lb;
    let s = lb;
    while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1);
    return `${s}…`;
  };
  values.forEach((v, i) => {
    const cy = pad.t + slot * i + slot / 2;
    const bw = ((w - pad.l - pad.r) * v) / max;
    ctx.fillStyle = opts.color || TEAL;
    ctx.fillRect(pad.l, cy - barH / 2, bw, barH);
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(fitLabel(labels[i]), pad.l - 8, cy);
    // Value label: outside the bar when it fits, otherwise inside the bar
    // end in white — a max-width bar must never push its value off the
    // canvas edge (was: "US$55,53 mld" rendered as "US$55,53").
    const valText = opts.formatValue(v);
    ctx.font = 'bold 12px system-ui, sans-serif';
    const tw = ctx.measureText(valText).width;
    if (pad.l + bw + 8 + tw <= w - 2) {
      ctx.fillStyle = NAVY;
      ctx.textAlign = 'left';
      ctx.fillText(valText, pad.l + bw + 8, cy);
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'right';
      ctx.fillText(valText, pad.l + bw - 8, cy);
    }
    ctx.font = '12px system-ui, sans-serif';
  });
}

// Grouped bars: two series side by side per label (exports vs imports).
export function groupedBarChart(canvas, labels, seriesA, seriesB, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 52, r: 14, t: 22, b: 44 };
  const max = Math.max(...seriesA, ...seriesB);
  const { ticks, lo, hi } = niceTicks(0, max);
  const fmtTick = opts.formatTick || ((v) => String(v));
  drawAxes(ctx, pad, w, h, ticks, lo, hi, fmtTick);
  const slot = (w - pad.l - pad.r) / labels.length;
  const barW = Math.min(34, slot * 0.3);
  const y = (v) => pad.t + ((hi - v) / (hi - lo)) * (h - pad.t - pad.b);
  ctx.font = 'bold 11px system-ui, sans-serif';
  ctx.textAlign = 'center';
  labels.forEach((lb, i) => {
    const cx = pad.l + slot * i + slot / 2;
    const pairs = [
      { v: seriesA[i], color: TEAL },
      { v: seriesB[i], color: AMBER },
    ];
    pairs.forEach((p, k) => {
      const bx = cx + (k === 0 ? -barW - 2 : 2);
      ctx.fillStyle = p.color;
      ctx.fillRect(bx, y(p.v), barW, y(0) - y(p.v));
      ctx.fillStyle = INK;
      ctx.fillText(opts.formatValue(p.v), bx + barW / 2, y(p.v) - 8);
    });
  });
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  labels.forEach((lb, i) => {
    const cx = pad.l + slot * i + slot / 2;
    ctx.fillText(lb, cx, h - 24);
  });
  // Legend.
  ctx.textAlign = 'left';
  ctx.font = '12px system-ui, sans-serif';
  const ly = h - 8;
  ctx.fillStyle = TEAL;
  ctx.fillRect(pad.l, ly - 9, 12, 12);
  ctx.fillStyle = INK;
  ctx.fillText(opts.legendA || 'A', pad.l + 17, ly);
  const bx = pad.l + 17 + ctx.measureText(opts.legendA || 'A').width + 22;
  ctx.fillStyle = AMBER;
  ctx.fillRect(bx, ly - 9, 12, 12);
  ctx.fillStyle = INK;
  ctx.fillText(opts.legendB || 'B', bx + 17, ly);
}
