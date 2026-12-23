// Drop hammer on a pile, the two move on together. g = 9.81.
//   m1  hammer, m2  pile, kg;  h  drop, m;  R  mean resistance of the soil, kN
// Pure function. v, speed at the pile head, u, speed just after, m/s;  s, how far the pile goes down, mm;  lost, share of the energy lost in the blow, percent.
export function pileHammer({ m1, m2, h, R }) {
  if (!([m1, m2, h, R].every((x) => Number.isFinite(x) && x > 0) && 1000 * R > 9.81 * (m1 + m2))) throw new RangeError('inputs out of range');
  const v = Math.sqrt(2 * 9.81 * h); const m = m1 + m2; const u = (m1 * v) / m; return { v, u, s: (500 * m * u * u) / (1000 * R - 9.81 * m), lost: (100 * m2) / m };
}
