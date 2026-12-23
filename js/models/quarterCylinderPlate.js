// Water force on a quarter-cylinder plate that joins a vertical wall to a floor, water inside.
//   r  radius   b  length of the plate   d  depth of water above its top edge (m)
// Pure function. Horizontal: force on the vertical projection. Vertical: weight of the water above.
export function quarterCylinderPlate({ r, b, d }) {
  if (![r, b, d].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid plate input');
  const g = 9.81; const hbar = d + r / 2; const area = d * r + (Math.PI * r * r) / 4;
  const FH = g * hbar * r * b; const FV = g * area * b;
  return { hbar, area, FH, FV, F: Math.hypot(FH, FV) };
}
