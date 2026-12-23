// Tripod of three equal legs with its feet evenly spaced on a circle and a load at the apex, above the center.
//   W  load, kN;  h  height, m;  a  distance from the center to each foot, m. Legs pinned, their weight neglected.
// Pure function. leg, H (outward push of each leg) and cord (tension in cords tying the feet to each other) in kN.
export function tripodLoad({ W, h, a }) {
  if (![W, h, a].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const s = Math.hypot(h, a); const H = (W * a) / (3 * h);
  return { s, leg: (W * s) / (3 * h), H, cord: H / Math.sqrt(3) };
}
