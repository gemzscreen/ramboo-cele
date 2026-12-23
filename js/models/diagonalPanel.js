// Square masonry panel pressed along a diagonal (method of ASTM E519): shear strength and stiffness.
//   P  failure load, kN;  s  side, t  thickness, mm;  n  solid part, percent;  P1  load, kN, at which the gauges of length g mm read dV shortening, dH lengthening, mm
// Pure function. A, mm^2;  S, MPa;  strain, 10^-6;  G, MPa.
export function diagonalPanel({ P, s, t, n, P1, dV, dH, g }) {
  if (!([P, s, t, n, P1, dV, dH, g].every((x) => Number.isFinite(x) && x > 0) && P1 < P && n <= 100)) throw new RangeError('inputs out of range');
  const A = (s * t * n) / 100; const S = (707 * P) / A; const strain = (1e6 * (dV + dH)) / g; return { A, S, S1: (707 * P1) / A, strain, G: (1e6 * ((707 * P1) / A)) / strain };
}
