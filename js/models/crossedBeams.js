// Two simple steel beams that cross at their middles and carry one load there together. E = 200 GPa.
//   P  kN;  L1, L2  spans, m;  I1, I2  10^6 mm^4
// Pure function. P1, P2, shares, kN;  M1, M2, moments, kN m;  y, common deflection, mm.
export function crossedBeams({ P, L1, L2, I1, I2 }) {
  if (!([P, L1, L2, I1, I2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k1 = I1 / L1 ** 3; const k2 = I2 / L2 ** 3; const P1 = (P * k1) / (k1 + k2); const P2 = P - P1; return { P1, P2, M1: (P1 * L1) / 4, M2: (P2 * L2) / 4, y: (1000 * P1 * L1 ** 3) / (9600 * I1) };
}
