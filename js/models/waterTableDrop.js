// Sand over clay; the water table in the sand is lowered. Stresses at the middle of the clay.
//   g, gs  unit weight of the sand above and below the water table, gc  saturated unit weight of the clay, kN/m^3
//   d1, d2  first and second depth of the water table, H1  thickness of the sand, H2  thickness of the clay, m;  mv  coefficient of volume compressibility, m^2/MN
// Pure function. s1, s2 effective stresses, kPa;  S, compression of the clay, mm.
export function waterTableDrop({ g, gs, gc, d1, d2, H1, H2, mv }) {
  if (!([g, gs, gc, d1, d2, H1, H2, mv].every((x) => Number.isFinite(x) && x > 0) && d2 > d1 && d2 <= H1)) throw new RangeError('inputs out of range');
  const at = (d) => g * d + (gs - 9.81) * (H1 - d) + ((gc - 9.81) * H2) / 2; const s1 = at(d1); const s2 = at(d2); return { s1, s2, rise: s2 - s1, S: mv * (s2 - s1) * H2 };
}
