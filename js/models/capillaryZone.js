// Sand with a zone above the water table that is full of capillary water.
//   gd  dry unit weight above that zone, gs  saturated unit weight, kN/m^3;  d  depth of the water table, m;  hc  height of the zone, m;  z  depth of a point below the water table, m
// Pure function. Effective stresses, kPa: top, just inside the top of the zone;  wt, at the water table;  pt, at the point.
export function capillaryZone({ gd, gs, d, hc, z }) {
  if (!([gd, gs, d, hc, z].every((x) => Number.isFinite(x) && x > 0) && hc < d && gs > gd)) throw new RangeError('inputs out of range');
  const above = gd * (d - hc); return { above, suction: 9.81 * hc, top: above + 9.81 * hc, wt: above + gs * hc, pt: above + gs * hc + (gs - 9.81) * z };
}
