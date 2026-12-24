// Step ladder on a smooth floor with legs of a fixed length: pull in the chain between them.
//   W  person, kN;  l  leg, a  half of the distance between the feet, m;  s  place of the person along the front leg, k  place of the chain, both as parts of the leg from the floor
// Pure function. h, height, m;  T, pull in the chain, RA, front foot, RB, rear foot, kN;  q, angle of a leg to the floor, degrees.
import { stepLadder } from './stepLadder.js';

export function tiedLadder({ W, l, a, s, k }) {
  if (!([W, l, a, s, k].every((x) => Number.isFinite(x) && x > 0) && a < l && s <= 1 && k < 1)) throw new RangeError('inputs out of range');
  const h = Math.sqrt(l * l - a * a); const o = stepLadder({ W, a, h, t: k * h, y: s * h }); return { h, T: o.T, RA: o.RA, RB: o.RB, q: (Math.atan2(h, a) * 180) / Math.PI };
}
