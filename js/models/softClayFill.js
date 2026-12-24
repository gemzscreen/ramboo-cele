// Strength of a normally consolidated clay from its plasticity index (Skempton) and the fill that it carries.
//   G  saturated unit weight, kN/m^3;  z  depth, m, water table at the surface;  PI  %;  gf  fill, kN/m^3;  FS  safety factor
// Pure function. p, effective stress, c, undrained strength, qu = 5.14c, kPa;  h, highest fill, m.
export function softClayFill({ G, z, PI, gf, FS }) {
  if (!([G, z, PI, gf, FS].every((x) => Number.isFinite(x) && x > 0) && G > 9.81)) throw new RangeError('inputs out of range');
  const p = (G - 9.81) * z; const ratio = 0.11 + 0.0037 * PI; const c = ratio * p; const qu = 5.14 * c; return { p, ratio, c, qu, h: qu / (FS * gf) };
}
