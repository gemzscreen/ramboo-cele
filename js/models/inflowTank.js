// Tank with a steady inflow and a hole in its floor.
//   Q  inflow, L/s;  d  hole, mm;  C  coefficient of discharge;  A  plan area, m^2;  h1  depth at one moment, hm  depth that is wanted, m
// Pure function. hs, depth that stays, m;  Q1, outflow at h1, L/s;  v1, rise at that moment, mm/min;  d2, hole that keeps hm, mm.
export function inflowTank({ Q, d, C, A, h1, hm }) {
  if (!([Q, d, C, A, h1, hm].every((x) => Number.isFinite(x) && x > 0) && C <= 1)) throw new RangeError('inputs out of range');
  const a = (Math.PI * d * d) / 4e6; const hs = (Q / 1000 / (C * a)) ** 2 / 19.62; const Q1 = 1000 * C * a * Math.sqrt(19.62 * h1); return { a, hs, Q1, v1: (60 * (Q - Q1)) / A, d2: d * (hs / hm) ** 0.25 };
}
