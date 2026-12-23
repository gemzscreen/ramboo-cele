// What a symmetric matrix [a b; b d] does to a unit vector at an angle q.
//   a, b, d  entries;  q  degrees
// Pure function. x, y, the new vector;  size;  turn, angle from the old to the new vector, degrees, -180 to 180;  big, small, eigenvalues;  qb, direction of the larger one, degrees, -90 to 90;  along, part of the new vector along the old one.
export function eigenTurn({ a, b, d, q }) {
  if (!([a, b, d, q].every(Number.isFinite))) throw new RangeError('inputs out of range');
  const t = (q * Math.PI) / 180; const c = Math.cos(t); const s = Math.sin(t); const x = a * c + b * s; const y = b * c + d * s; const h = Math.hypot((a - d) / 2, b); const m = (a + d) / 2;
  return { x, y, size: Math.hypot(x, y), turn: (Math.atan2(c * y - s * x, c * x + s * y) * 180) / Math.PI, along: c * x + s * y, big: m + h, small: m - h, qb: (Math.atan2(2 * b, a - d) * 90) / Math.PI };
}
