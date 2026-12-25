// Point set out from two pegs by two distances.
//   c  distance between pegs A and B, a  tape from A, b  tape from B, m
// Pure function. d, distance along the line from A, h, distance from the line, m.
export function twoTapes({ c, a, b }) {
  if (!([c, a, b].every((x) => Number.isFinite(x) && x > 0) && a + b > c && Math.abs(a - b) < c)) throw new RangeError('inputs out of range');
  const d = (c * c + a * a - b * b) / (2 * c); return { d, h: Math.sqrt(a * a - d * d) };
}
