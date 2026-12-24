// Half-sphere window in an upright wall that bulges into sea water (10.05 kN/m^3).
//   D  diameter, h  depth of its center, m
// Pure function. H, level force, U, upward force, kN;  q, angle of the resultant above the horizontal, degrees.
export function bubbleWindow({ D, h }) {
  if (!([D, h].every((x) => Number.isFinite(x) && x > 0) && h > D / 2)) throw new RangeError('inputs out of range');
  const H = (10.05 * h * Math.PI * D * D) / 4; const U = (10.05 * Math.PI * D ** 3) / 12; return { H, U, F: Math.hypot(H, U), q: (Math.atan2(U, H) * 180) / Math.PI };
}
