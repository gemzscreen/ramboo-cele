// Midspan deflection of a simply supported steel beam with a uniform load and a load at midspan.
//   L  span, m;  w  kN/m;  P  kN;  I  moment of inertia, 10^6 mm^4
// Pure function, E = 200 GPa. Deflections in mm; Ireq is the least I for a deflection of L/360, 10^6 mm^4.
export function beamDeflection({ L, w, P, I, E = 200 }) {
  if (![L, w, P, I, E].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const uniform = (5 * w * L ** 4 * 1000) / (384 * E * I); const point = (P * L ** 3 * 1000) / (48 * E * I); const limit = (L * 1000) / 360;
  return { uniform, point, total: uniform + point, limit, Ireq: (I * (uniform + point)) / limit };
}
