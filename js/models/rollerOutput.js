// Output of a roller that compacts fill.
//   W  width that counts in a pass, m;  S  speed, km/h;  t  compacted layer, mm;  N  passes;  E  efficiency, percent
// Pure function. A, area rolled once in an hour of work, m^2;  Q, compacted volume, m^3/h.
export function rollerOutput({ W, S, t, N, E }) {
  if (!([W, S, t, N, E].every((x) => Number.isFinite(x) && x > 0) && E <= 100)) throw new RangeError('inputs out of range');
  const A = 1000 * S * W * (E / 100); return { A, Q: (A * t) / 1000 / N };
}
