// Soil from a borrow pit, in trucks and in a compacted fill; the dry mass stays the same.
//   g  moist unit weight in the pit, kN/m^3;  w  water content there, %;  gl, gf  dry unit weights in the trucks and in the fill, kN/m^3;  V  fill, m^3;  q  truck, m^3
// Pure function. gd, dry unit weight in the pit, kN/m^3;  Vb, volume of the pit, Vl, loose volume, m^3;  S, swell, %;  T, trips.
export function fillEarth({ g, w, gl, gf, V, q }) {
  if (!([g, w, gl, gf, V, q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const gd = g / (1 + w / 100); if (gl >= gd) throw new RangeError('loose soil is lighter'); const Vb = (V * gf) / gd; const Vl = (V * gf) / gl; return { gd, Vb, Vl, S: 100 * (gd / gl - 1), T: Math.ceil(Vl / q - 1e-9) };
}
