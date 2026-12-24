// Spiral reinforcement of a round column.
//   D  column, c  clear cover, b  bar, s  pitch, mm;  H  height, m;  t  extra turns at both ends together
// Pure function. d, diameter of the spiral between bar centers, mm;  n, turns;  l, length, m;  m, mass, kg (7850 kg/m^3).
export function spiralBar({ D, c, b, s, H, t }) {
  if (!([D, c, b, s, H, t].every((x) => Number.isFinite(x) && x > 0) && D > 2 * c + b)) throw new RangeError('inputs out of range');
  const d = D - 2 * c - b; const one = Math.hypot(Math.PI * d, s) / 1000; const n = (1000 * H) / s; const l = n * one + (t * Math.PI * d) / 1000; return { d, n, one, l, m: (l * 7850 * Math.PI * b * b) / 4e6 };
}
