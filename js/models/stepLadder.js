// Step ladder on a smooth floor: two equal legs hinged at the top and tied by a level rod. The weight of the ladder is neglected.
//   W  person, kN;  a  half of the distance between the feet, h  height of the hinge, t  height of the tie, y  height of the person on the front leg, m
// Pure function. RA, floor under the front foot, RB, under the rear foot, T, pull in the tie, H, force in the hinge, kN.
export function stepLadder({ W, a, h, t, y }) {
  if (!([W, a, h, t, y].every((x) => Number.isFinite(x) && x > 0) && t < h && y <= h)) throw new RangeError('inputs out of range');
  const RB = (W * y) / (2 * h); const T = (RB * a) / (h - t); return { RB, RA: W - RB, T, H: Math.hypot(RB, T) };
}
