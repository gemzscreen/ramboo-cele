// Standard penetration test in sand corrected for energy, rod length and overburden.
//   N  blows;  ER  energy, percent;  Cr  rod factor;  z  depth, zw  depth of the water table, m;  yt  above, ys  below the table, kN/m^3
// Pure function. s, effective overburden pressure, kPa;  N60;  Cn;  N1, corrected for all;  phi = 20 + sqrt(15.4 N1), degrees.
export function sptCorrected({ N, ER, Cr, z, zw, yt, ys }) {
  if (!([N, ER, Cr, z, yt, ys].every((x) => Number.isFinite(x) && x > 0) && zw >= 0 && zw <= z)) throw new RangeError('inputs out of range');
  const s = yt * zw + (ys - 9.81) * (z - zw); const N60 = (N * ER * Cr) / 60; const Cn = Math.sqrt(100 / s); const N1 = Cn * N60; return { s, N60, Cn, N1, phi: 20 + Math.sqrt(15.4 * N1) };
}
