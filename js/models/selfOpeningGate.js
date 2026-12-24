// Upright gate on a level shaft, water on one side up to y above its top edge. It turns when the center of pressure is above the shaft.
//   y  water above the top edge (0 or more), a  shaft above the bottom edge, h  height, b  width, m
// Pure function. F, force, kN;  c, center of pressure above the bottom, m;  M, turning moment that opens it (negative: held by the stop), kN m;  at, water above the top edge at which it turns, m (Infinity when never, below 0 when it cannot hold water to its top).
export function selfOpeningGate({ y, a, h, b }) {
  if (!(y >= 0 && a < h && [a, h, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const m = y + h / 2; const F = 9.81 * m * h * b; const c = h / 2 - (h * h) / (12 * m); return { F, c, M: F * (c - a), at: a < h / 2 ? (h * h) / (12 * (h / 2 - a)) - h / 2 : Infinity };
}
