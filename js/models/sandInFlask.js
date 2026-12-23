// Specific gravity of sand in a flask: 500 g of sand, saturated and dry on its surface.
//   A  oven-dry mass, g;  B  flask full of water, g;  C  flask with the sand and full of water, g
// Pure function. out, water pushed out, g;  ssd, bulk specific gravity, saturated surface-dry;  od, oven-dry;  app, apparent;  ab, absorption, percent.
export function sandInFlask({ A, B, C }) {
  if (!([A, B, C].every((x) => Number.isFinite(x) && x > 0) && A < 500 && C > B && B + A > C)) throw new RangeError('inputs out of range');
  const out = B + 500 - C; return { out, ssd: 500 / out, od: A / out, app: A / (B + A - C), ab: (100 * (500 - A)) / A };
}
