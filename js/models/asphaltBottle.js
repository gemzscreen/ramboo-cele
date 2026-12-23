// Specific gravity of asphalt cement with a glass bottle and water.
//   A  bottle empty, B  full of water, C  with asphalt, D  with asphalt and water, g
// Pure function. asphalt, water it displaces, g;  G.
export function asphaltBottle({ A, B, C, D }) {
  if (!([A, B, C, D].every((x) => Number.isFinite(x) && x > 0) && C > A && B - A > D - C)) throw new RangeError('inputs out of range');
  const asphalt = C - A; const water = B - A - (D - C); return { asphalt, water, G: asphalt / water };
}
