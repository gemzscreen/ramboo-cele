// Parabolic cable whose supports are at different heights.
//   L  span, c  height of A above B, s  depth of the lowest point below B, m;  w  load, kN per horizontal m
// Pure function. x, distance of the lowest point from B, m;  H, horizontal tension, T, largest tension (at A), Q, tension at B, kN.
export function unevenCable({ L, c, s, w }) {
  if (!([L, c, s, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = (L * Math.sqrt(s)) / (Math.sqrt(s) + Math.sqrt(s + c)); const H = (w * x * x) / (2 * s); return { x, H, T: Math.hypot(H, w * (L - x)), Q: Math.hypot(H, w * x) };
}
