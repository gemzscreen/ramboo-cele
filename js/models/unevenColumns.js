// Rectangular footing under two columns placed evenly about its middle, with different loads.
//   L  length, B  width, s  between the columns, m;  P1 < P2  kN
// Pure function. M, moment about the middle, kN m;  q1, larger, q2, smaller net pressure, kPa;  e, distance of the resultant from the middle, m.
export function unevenColumns({ L, B, s, P1, P2 }) {
  if (!([L, B, s, P1, P2].every((x) => Number.isFinite(x) && x > 0) && s < L && P2 > P1 && ((P2 - P1) * s) / 2 / (P1 + P2) < L / 6)) throw new RangeError('inputs out of range');
  const P = P1 + P2; const M = ((P2 - P1) * s) / 2; const q0 = P / (L * B); const x = (6 * M) / (B * L * L); return { P, M, q0, q1: q0 + x, q2: q0 - x, e: M / P };
}
