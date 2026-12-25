// Upright clay core on tight rock with free water at both faces, Dupuit flow.
//   H, h  water on the two sides, w  thickness of the core, L  length of the dam, m;  k  permeability, 10^-8 m/s;  q  wanted loss, m^3/day
// Pure function. Q, seepage through 1 m, L/day;  W, loss of the dam, m^3/day;  x, thickness for the wanted loss, m.
export function clayCore({ H, h, w, k, L, q }) {
  if (!([H, h, w, k, L, q].every((x) => Number.isFinite(x) && x > 0) && H > h)) throw new RangeError('inputs out of range');
  const Q = (0.432 * k * (H * H - h * h)) / w; const W = (Q * L) / 1000; return { Q, W, x: (w * W) / q };
}
