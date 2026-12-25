// Liquefaction of clean sand by the simplified procedure, magnitude 7.5.
//   z  depth, w  water table, m;  g1, g2  unit weight above and below the water, kN/m^3;  a  peak acceleration, part of g;  R  cyclic resistance ratio;  F  safety wanted
// Pure function. st, se, total and effective stress, kPa;  rd, depth factor;  C, cyclic stress ratio;  FS, factor of safety;  A, acceleration for the safety F, part of g.
export function sandShaking({ z, w, g1, g2, a, R, F }) {
  if (!([z, w, g1, g2, a, R, F].every((x) => Number.isFinite(x) && x > 0) && z > w && z <= 9.15)) throw new RangeError('inputs out of range');
  const st = g1 * w + g2 * (z - w); const se = st - 9.81 * (z - w); const rd = 1 - 0.00765 * z; const C = (0.65 * a * st * rd) / se; const FS = R / C; return { st, se, rd, C, FS, A: (a * FS) / F };
}
