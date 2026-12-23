// Concrete gravity dam with a vertical upstream face, no uplift, per metre of length.
//   H  height   a  crest width   B  base width   d  depth of water (m)   gc  unit weight of concrete (kN/m3)   mu  base friction
// Pure function. Moments are taken about the toe; the section is a rectangle and a triangle.
export function gravityDam({ H, a, B, d, gc, mu }) {
  if (![H, a, B, d, gc, mu].every((x) => Number.isFinite(x) && x > 0) || a >= B || d > H) throw new RangeError('invalid dam input');
  const W1 = gc * a * H; const x1 = B - a / 2;
  const W2 = (gc * (B - a) * H) / 2; const x2 = (2 * (B - a)) / 3;
  const W = W1 + W2; const P = (9.81 * d * d) / 2;
  const RM = W1 * x1 + W2 * x2; const OM = (P * d) / 3;
  const x = (RM - OM) / W; const e = B / 2 - x;
  return { W1, x1, W2, x2, W, P, RM, OM, x, e, FSs: (mu * W) / P, FSo: RM / OM, toe: (W / B) * (1 + (6 * e) / B), heel: (W / B) * (1 - (6 * e) / B) };
}
