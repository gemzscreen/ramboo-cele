// Slip circle in clay without drainage; a berm at the toe pushes against the slide.
//   c  strength, kPa;  r  radius, m;  a  angle at the center, degrees;  W  weight above the circle, kN per m, d  its arm, m;  b  arm of the berm, m;  F  wanted safety;  q  line load on the crest, kN per m, s  its arm, m
// Pure function. R, D, resisting and driving moments, kN m per m;  F0, safety;  Wb, weight of the berm, kN per m;  Fq, safety with the line load, without a berm.
export function toeBerm({ c, r, a, W, d, b, F, q, s }) {
  if (!([c, r, a, W, d, b, F, q, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = (c * r * r * a * Math.PI) / 180; const D = W * d; const Wb = (D - R / F) / b; if (Wb <= 0) throw new RangeError('no berm needed'); return { R, D, F0: R / D, Wb, Fq: R / (D + q * s) };
}
