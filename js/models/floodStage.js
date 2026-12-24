// River that rises over its bank: main channel alone below the bank, main channel and flood plain above it (Manning, parts taken separately).
//   b1, b2  widths of the channel and the plain, y  depth in the channel, h  height of the bank, m;  S  fall in m per km;  n1, n2  roughness
// Pure function. y2, depth on the plain, m;  Q1, Q2, Q, discharges, m^3/s;  V1, V2, velocities, m/s;  share, part of the flow on the plain, %.
import { floodPlain } from './floodPlain.js';

export function floodStage(v) {
  const { b1, b2, y, h, S, n1, n2 } = v; if (![b1, b2, y, h, S, n1, n2].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs out of range');
  if (y > h) { const r = floodPlain(v); const Q = r.Q1 + r.Q2; return { y2: r.y2, Q1: r.Q1, Q2: r.Q2, Q, V1: r.Q1 / r.A1, V2: r.Q2 / r.A2, share: (100 * r.Q2) / Q }; }
  const A = b1 * y; const V1 = ((A / (b1 + 2 * y)) ** (2 / 3) * Math.sqrt(S / 1000)) / n1; return { y2: 0, Q1: A * V1, Q2: 0, Q: A * V1, V1, V2: 0, share: 0 };
}
