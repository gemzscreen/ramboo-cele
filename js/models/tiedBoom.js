// Boom hinged at its foot and held by a level rope from its top.
//   L  length, m;  q  slope, degrees;  W  weight at the middle, Q  load at the top, kN
// Pure function. T, pull of the rope, kN;  R, reaction of the hinge, kN;  dir, its angle with the level, degrees;  N, compression in the boom just below its top, kN.
export function tiedBoom({ L, q, W, Q }) {
  if (!([L, q, Q].every((x) => Number.isFinite(x) && x > 0) && W >= 0 && q < 90)) throw new RangeError('inputs out of range');
  const z = (q * Math.PI) / 180; const T = (Q + W / 2) / Math.tan(z); return { T, R: Math.hypot(T, W + Q), dir: (Math.atan2(W + Q, T) * 180) / Math.PI, N: Q * Math.sin(z) + T * Math.cos(z) };
}
