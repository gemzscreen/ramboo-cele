// Steel section with tension and a load across it (NSCP 2015 H1, yielding governs), Fy = 248 MPa.
//   A  mm^2;  Z  10^3 mm^3;  L  m;  P  factored tension, kN;  w  factored load, kN/m
// Pure function. Pc, Mc, design strengths, kN, kN m;  M, kN m;  k, P/Pc;  R, value of the interaction equation.
export function tieBeam({ A, Z, L, P, w }) {
  if (!([A, Z, L, P, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Pc = (0.9 * 248 * A) / 1000; const Mc = (0.9 * 248 * Z) / 1000; const M = (w * L * L) / 8; const k = P / Pc; const m = M / Mc; return { Pc, Mc, M, k, m, R: k >= 0.2 ? k + (8 / 9) * m : k / 2 + m };
}
