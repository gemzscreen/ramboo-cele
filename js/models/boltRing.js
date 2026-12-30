// Pole on a ring of anchor bolts that take pull and push (plate on leveling nuts). One bolt lies in the direction of bending.
//   N  bolts;  D  diameter of the ring, mm;  M  moment, kN m;  W  upright load, kN;  f  design tensile stress of a bolt, MPa
// Pure function. T, largest pull, C, largest push, m, share of the moment, kN;  d, least diameter, mm.
export function boltRing({ N, D, M, W, f }) {
  if (!(Number.isInteger(N) && N > 3 && [D, M, W, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const m = (4000 * M) / (N * D); const T = m - W / N; if (T <= 0) throw new RangeError('no pull'); return { m, T, C: m + W / N, d: Math.sqrt((4000 * T) / (Math.PI * f)) };
}
