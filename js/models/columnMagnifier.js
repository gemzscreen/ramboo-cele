// Steel beam-column in a braced frame, bent in single curvature by end moments: magnified moment (load and resistance factors, E = 200 GPa, K = 1).
//   P  axial load, kN;  M1, M2  smaller and larger end moment, kN.m;  I  10^6 mm^4;  L  m
// Pure function. Pe, kN;  Cm;  raw, Cm/(1 - P/Pe);  B, at least 1;  M, kN.m;  P0, axial load up to which M2 is not magnified, kN.
export function columnMagnifier({ P, M1, M2, I, L }) {
  if (!([P, M1, M2, I, L].every((x) => Number.isFinite(x) && x > 0) && M1 <= M2)) throw new RangeError('inputs out of range');
  const Pe = (Math.PI ** 2 * 200 * I) / (L * L); if (P >= Pe) throw new RangeError('the column buckles'); const Cm = 0.6 + (0.4 * M1) / M2; const raw = Cm / (1 - P / Pe); const B = Math.max(1, raw); return { Pe, Cm, raw, B, M: B * M2, P0: Pe * (1 - Cm) };
}
