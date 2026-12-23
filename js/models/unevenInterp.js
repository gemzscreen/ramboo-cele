// Second-degree polynomial through readings at 10, 20 and 40, read at 30 (Lagrange).
// Pure function. y, and linear, the straight line between the last two readings.
export function unevenInterp({ y1, y2, y3 }) {
  if (!([y1, y2, y3].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { y: -y1 / 3 + y2 + y3 / 3, linear: (y2 + y3) / 2 };
}
