// Difference of elevation from satellite heights above the ellipsoid and the height of the geoid.
//   ha, hb  heights of the points, Na, Nb  heights of the geoid above the ellipsoid, m
// Pure function. dh, dN, H, elevation of B above A, m.
export function satelliteLevel({ ha, hb, Na, Nb }) {
  if (!([ha, hb, Na, Nb].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const dh = hb - ha; const dN = Nb - Na; return { dh, dN, H: dh - dN };
}
