// Pole hinged at its foot, held against a horizontal pull at the top by one guy on the opposite side.
//   H  pull, kN;  h  height of the pole, a  distance of the anchor from the foot, m;  W  weight of the anchor block, kN
// Pure function. T, force in the guy, N, compression in the pole, U, upward pull on the anchor, kN;  q, angle of the guy with the ground, degrees;  F, safety against lifting the block;  am, distance for a safety of 1.5, m.
export function guyPole({ H, h, a, W }) {
  if (!([H, h, a, W].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const U = (H * h) / a; return { T: Math.hypot(H, U), N: U, U, q: (Math.atan2(h, a) * 180) / Math.PI, F: W / U, am: (1.5 * H * h) / W };
}
