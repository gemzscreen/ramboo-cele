// Tension steel for a rectangular beam that must carry a factored moment. fy = 415 MPa, strength reduction factor 0.90.
//   b, d  width and effective depth, mm;  Mu  kN.m;  fc  MPa
// Pure function. Rn, MPa;  As, steel needed, mm^2;  a, c, stress block and neutral axis, mm;  least, minimum steel, mm^2;  strain of the steel.
export function steelForMoment({ b, d, Mu, fc }) {
  if (!([b, d, Mu, fc].every((x) => Number.isFinite(x) && x > 0) && (2 * Mu * 1e6) / (0.9 * b * d * d) < 0.85 * fc)) throw new RangeError('inputs out of range');
  const Rn = (Mu * 1e6) / (0.9 * b * d * d); const rho = ((0.85 * fc) / 415) * (1 - Math.sqrt(1 - (2 * Rn) / (0.85 * fc))); const As = rho * b * d; const a = (As * 415) / (0.85 * fc * b); const beta = fc <= 28 ? 0.85 : Math.max(0.65, 0.85 - (0.05 * (fc - 28)) / 7); const c = a / beta;
  return { Rn, rho, As, a, beta, c, least: (Math.max(0.25 * Math.sqrt(fc), 1.4) * b * d) / 415, strain: (0.003 * (d - c)) / c };
}
