// One level ring of an arch dam with a given thickness (cylinder theory), and the concrete it needs at the allowable stress.
//   B  chord between the rock walls, h  water above the ring, t  thickness, m;  q  central angle, degrees;  s  allowable compression, MPa
// Pure function. r, radius, l, length, m;  T, thrust in a ring 1 m high, kN;  f, compression, MPa;  tn, thickness needed, m;  V, concrete of the ring 1 m high with it, m^3.
import { archDam } from './archDam.js';

export function ringOfDam({ B, h, t, q, s }) {
  if (!(Number.isFinite(t) && t > 0)) throw new RangeError('inputs out of range');
  const d = archDam({ B, q, h, s }); return { r: d.r, l: d.l, T: d.T, f: d.T / (1000 * t), tn: d.t, V: d.t * d.l };
}
