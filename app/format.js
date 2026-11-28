// Small formatting helpers for NusaData. Indonesian number format
// (comma decimal, dot thousands) throughout, matching BPS publications.

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function fmtPop(n) {
  if (n >= 1e6) return `${(n / 1e6).toFixed(2).replace('.', ',')} jt`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace('.', ',')} rb`;
  return String(n);
}

export function fmtPct(v, digits = 2) {
  return `${v.toFixed(digits).replace('.', ',')}%`;
}

export function fmtMoney(n, digits = 2) {
  return n.toFixed(digits).replace('.', ',');
}

export const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
