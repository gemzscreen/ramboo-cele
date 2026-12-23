// Reversed curve with equal radii between two parallel tangents.
//   p  distance between the tangents, m;  I  central angle of each branch, degrees
// Pure function. R, m;  across, distance between PC and PT along the tangents, m.
export function reversedCurve({ p, I }) {
  if (!([p, I].every((x) => Number.isFinite(x) && x > 0) && I < 90)) throw new RangeError('inputs out of range');
  const a = (I * Math.PI) / 180; const R = p / (2 * (1 - Math.cos(a))); return { R, across: 2 * R * Math.sin(a) };
}
