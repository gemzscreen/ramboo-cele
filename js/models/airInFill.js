// Air left in a compacted fill.
//   y  moist unit weight, kN/m^3;  w  water content, percent;  G  specific gravity of the grains
// Pure function. yd, dry unit weight, kN/m^3;  Vs, Vw, volumes in 1 m^3, percent;  air, percent of the volume;  wz, water content that would fill every void, percent.
export function airInFill({ y, w, G }) {
  if (!([y, w, G].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const yd = y / (1 + w / 100); const Vs = (100 * yd) / (9.81 * G); const Vw = (yd * w) / 9.81; const air = 100 - Vs - Vw; if (!(air > 0)) throw new RangeError('no room for air'); return { yd, Vs, Vw, air, wz: 100 * (9.81 / yd - 1 / G) };
}
