// Fall from rest with a drag that grows with the square of the speed: v = vt tanh(g t/vt).
//   m  mass, kg;  c  drag, N per (m/s)^2;  p  share of the final speed, %
// Pure function. vt, final speed, m/s;  t, time to reach the share, s;  y, fall until then, m.
export function quickFall({ m, c, p }) {
  if (!([m, c, p].every((x) => Number.isFinite(x) && x > 0) && p < 100)) throw new RangeError('inputs out of range');
  const vt = Math.sqrt((9.81 * m) / c); const x = Math.atanh(p / 100); return { vt, t: (vt * x) / 9.81, y: ((vt * vt) / 9.81) * Math.log(Math.cosh(x)) };
}
