// Beam A-B with an arm to a hinge and a span hung from the hinge to D. The live load may stand anywhere.
//   L  A to B, c  B to the hinge, d  hinge to D, m;  w  uniform live load, kN/m;  P  one moving load, kN
// Pure function. RB, largest reaction at B, kN;  MB, largest hogging moment at B, kN m;  UA, largest uplift at A, kN.
export function hungSpan({ L, c, d, w, P }) {
  if (!([L, c, d, w, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y = (L + c) / L; const MB = P * c + (w * c * (c + d)) / 2; return { y, RB: P * y + (w * y * (L + c + d)) / 2, MB, UA: MB / L };
}
