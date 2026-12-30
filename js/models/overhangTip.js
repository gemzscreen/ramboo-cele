// Steel beam on two supports with a load at the end of its overhang. E = 200 GPa.
//   L  span, a  overhang, m;  P  load, kN;  I  10^6 mm^4
// Pure function. u, largest rise of the span, t, drop of the free end, mm;  Q, load at midspan that brings the free end back to its level, kN.
export function overhangTip({ L, a, P, I }) {
  if (!([L, a, P, I].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const K = 200 * I; return { u: (1000 * P * a * L * L) / (9 * Math.sqrt(3) * K), xu: L / Math.sqrt(3), t: (1000 * P * a * a * (L + a)) / (3 * K), Q: (16 * P * a * (L + a)) / (3 * L * L) };
}
