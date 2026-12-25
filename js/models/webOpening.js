// Concrete beam with a long opening in its web: the parts above and below act as chords.
//   M  kN m, V  kN, factored, at the middle of the opening;  z  between the chord centers, L  length of the opening, m;  fy  MPa. The top chord takes 60% of the shear
// Pure function. N, force in a chord, kN;  Mt, end moment of the top chord, kN m;  As, steel for the pull of the bottom chord, mm^2.
export function webOpening({ M, V, z, L, fy }) {
  if (!([M, V, z, L, fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const N = M / z; return { N, Vt: 0.6 * V, Mt: (0.6 * V * L) / 2, As: (1000 * N) / (0.9 * fy) };
}
