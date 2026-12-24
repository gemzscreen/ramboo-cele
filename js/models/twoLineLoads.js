// Two long parallel walls on the ground, taken as line loads (Boussinesq).
//   p, q  loads, kN/m;  s  distance between them, z  depth, m
// Pure function, vertical stress increase, kPa. one, below the first wall from that wall only;  two, there from both;  mid, at the same depth midway.
export function twoLineLoads({ p, q, s, z }) {
  if (!([p, q, s, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const f = (Q, x) => (2 * Q) / (Math.PI * z * (1 + (x / z) ** 2) ** 2); return { one: f(p, 0), other: f(q, s), two: f(p, 0) + f(q, s), mid: f(p + q, s / 2) };
}
