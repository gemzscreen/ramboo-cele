// Long bars made of stock lengths with laps.
//   L  length to cover, l  stock length, m;  p  lap, mm;  d  bar, mm;  n  bars side by side
// Pure function. k, stock bars for one line (whole number);  W, mass of all bars, kg, with 7850 kg/m^3.
export function lappedBars({ L, l, p, d, n }) {
  if (!([L, l, p, d, n].every((x) => Number.isFinite(x) && x > 0) && p / 1000 < l)) throw new RangeError('inputs out of range');
  const a = p / 1000; const k = Math.max(1, Math.ceil((L - a) / (l - a) - 1e-9)); const all = L + (k - 1) * a; return { k, all, w: (7850 * Math.PI * d * d) / 4e6, W: (n * all * 7850 * Math.PI * d * d) / 4e6 };
}
