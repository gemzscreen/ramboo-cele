// Two pipes in parallel with the same Darcy friction factor, minor losses neglected.
//   Q  total flow (L/s)   L1, D1, L2, D2  length (m) and diameter (mm) of each pipe   f  friction factor
// Pure function. Equal head loss gives Q1/Q2 = sqrt[(L2/L1)(D1/D2)^5].
export function parallelPipes({ Q, L1, D1, L2, D2, f }) {
  if (![Q, L1, D1, L2, D2, f].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid pipe input');
  const ratio = Math.sqrt((L2 / L1) * (D1 / D2) ** 5);
  const Q2 = Q / (1 + ratio); const Q1 = Q - Q2;
  const A1 = (Math.PI / 4) * (D1 / 1000) ** 2; const A2 = (Math.PI / 4) * (D2 / 1000) ** 2;
  const V1 = Q1 / 1000 / A1; const V2 = Q2 / 1000 / A2;
  return { ratio, Q1, Q2, A1, A2, V1, V2, hf: (f * L1 * V1 * V1) / (2 * 9.81 * (D1 / 1000)) };
}
