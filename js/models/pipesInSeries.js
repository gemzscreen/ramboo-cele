// Two pipes in series between two reservoirs. Only friction counts.
//   D1, D2  bores, mm;  L1, L2  lengths, m;  f  Darcy friction factor of both;  H  difference of the water levels, m
// Pure function. Q, L/s;  v2, speed in the second pipe, m/s;  hL1, hL2, head losses, m.
export function pipesInSeries({ D1, L1, D2, L2, f, H }) {
  if (!([D1, L1, D2, L2, f, H].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const res = (D, L) => (8 * f * L) / (9.81 * Math.PI ** 2 * (D / 1000) ** 5); const r1 = res(D1, L1); const r2 = res(D2, L2); const q = Math.sqrt(H / (r1 + r2));
  return { r1, r2, Q: 1000 * q, v2: (4 * q) / (Math.PI * (D2 / 1000) ** 2), hL1: r1 * q * q, hL2: r2 * q * q };
}
