// Light of a lamp on level ground: at a spot, straight below, and how far a wanted light reaches (inverse square law).
//   I  cd;  h  height, d  level distance, m;  E0  wanted light, lux
// Pure function. E, light at the spot, E1, straight below, lux;  s, distance to the lamp, m;  reach, m (0 when the light is too weak everywhere);  best, height with the most light at the spot, m.
import { workLamp } from './workLamp.js';

export function lampReach({ I, h, d, E0 }) {
  if (!(Number.isFinite(E0) && E0 > 0)) throw new RangeError('inputs out of range');
  const { E, s } = workLamp({ I, h, d }); const q = Math.cbrt((I * h) / E0); return { E, s, E1: I / (h * h), reach: q > h ? Math.sqrt(q * q - h * h) : 0, best: d / Math.SQRT2 };
}
