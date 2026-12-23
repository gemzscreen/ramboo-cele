// Simply supported rectangular prestressed beam with a parabolic tendon: at the centroid at the ends, sag e at midspan.
//   b, h  section, mm;  L  span, m;  P  effective prestress, kN;  e  eccentricity at midspan, mm;  w  total load, kN/m
// Pure function. wb, the load the tendon carries upward, in kN/m; moments in kN.m; stresses in MPa, tension positive.
export function parabolicTendon({ b, h, L, P, e, w }) {
  if (![b, h, L, P, e, w].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const wb = (8 * P * (e / 1000)) / L ** 2; const Mnet = ((w - wb) * L ** 2) / 8; const S = (b * h * h) / 6; const axial = (P * 1000) / (b * h);
  return { wb, Mnet, S, axial, bottom: (Mnet * 1e6) / S - axial, top: -(Mnet * 1e6) / S - axial };
}
