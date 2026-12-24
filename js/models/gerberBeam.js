// Beam fixed at A with a hinge at B and a roller at C, uniform load on all of it and a load at the middle of BC.
//   a  A to B, b  B to C, m;  w  kN/m;  P  kN
// Pure function. C, B (force through the hinge), A, kN;  M, moment at A, kN m;  Mp, moment under P, kN m.
export function gerberBeam({ a, b, w, P }) {
  if (!([a, b, w, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const C = (w * b + P) / 2; return { C, B: C, A: w * a + C, M: (w * a * a) / 2 + C * a, Mp: (w * b * b) / 8 + (P * b) / 4 };
}
