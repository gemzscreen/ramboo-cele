// Pond with upright sides that empties through a long pipe into the open air. Loss at the entrance 0.5 v^2/(2g).
//   A  area of the pond, m^2;  L  length of the pipe, m;  D  its diameter, mm;  f  Darcy factor;  h, k  water above the end of the pipe at the start and at the end, m
// Pure function. Q, q, flow at the start and at the end, L/s;  T, time, hours;  K, sum of the loss factors with the speed at the end.
export function pondPipe({ A, L, D, f, h, k }) {
  if (!([A, L, D, f, h, k].every((x) => Number.isFinite(x) && x > 0) && k < h)) throw new RangeError('inputs out of range');
  const K = 1.5 + (1000 * f * L) / D; const a = (Math.PI * (D / 1000) ** 2) / 4; const Q = a * Math.sqrt((19.62 * h) / K); const q = a * Math.sqrt((19.62 * k) / K); return { K, Q: 1000 * Q, q: 1000 * q, T: (2 * A * (h - k)) / (Q + q) / 3600 };
}
