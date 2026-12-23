// Work to pump water from an upright round tank to a spout above its rim.
//   D  diameter, m;  h  depth of water at first, m;  z  height of the spout above the first water surface, m
// Pure function. W, kJ, to empty the tank: 9.81 A h (z + h/2).
export function pumpOutWork({ D, h, z }) {
  if (!([D, h, z].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; const weight = 9.81 * A * h; return { A, weight, arm: z + h / 2, W: weight * (z + h / 2) };
}
