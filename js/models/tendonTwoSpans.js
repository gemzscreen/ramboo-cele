// Prestressed beam over two equal spans; parabolic tendon in each span, at mid-depth at the ends.
//   L  span, m;  P  prestress, kN;  e1  height above mid-depth over the middle support, e2  depth below it at the middle of the span, mm
// Pure function. a, sag of the parabola, mm;  w, upward load, kN/m;  M, moment of the prestress over the support, M1, from the tendon's position, M2, from the support reactions, kN m.
export function tendonTwoSpans({ L, P, e1, e2 }) {
  if (!([L, P, e1, e2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = e2 + e1 / 2; const w = (8 * P * a) / (1000 * L * L); const M = (w * L * L) / 8; const M1 = (P * e1) / 1000; return { a, w, M, M1, M2: M - M1, R: (2 * (M - M1)) / L };
}
