// Long trench in soft clay (friction angle zero), empty or full of slurry.
//   c  undrained strength, kPa;  g  clay, gs  slurry, kN/m^3;  H  depth, m;  F  safety wanted
// Pure function. Hc, greatest depth of the empty trench, m;  FS, safety with slurry;  gn, least unit weight of the slurry for F, kN/m^3.
export function slurryTrench({ c, g, gs, H, F }) {
  if (!([c, g, gs, H, F].every((x) => Number.isFinite(x) && x > 0) && gs < g)) throw new RangeError('inputs out of range');
  return { Hc: (4 * c) / g, FS: (4 * c) / (H * (g - gs)), gn: g - (4 * c) / (F * H) };
}
