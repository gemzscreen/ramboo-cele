// Truss of three equal panels that sticks out from a wall. Each diagonal falls away from the wall; equal loads at the three bottom joints.
//   P  load at a joint, kN;  a  panel, h  height, m
// Pure function. For the panel at the wall: T, top chord (tension), B, bottom chord (compression), D, diagonal (tension), kN;  L, length of a diagonal, m.
export function wallTruss({ P, a, h }) {
  if (!([P, a, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = Math.hypot(a, h); return { L, T: (3 * P * a) / h, B: (6 * P * a) / h, D: (3 * P * L) / h };
}
