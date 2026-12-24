// Sand between a wall and rock that hangs partly on both faces (Janssen). K = 1 - sin(phi).
//   B  width, z  depth, m;  g  kN/m^3;  q  friction angle, dl  friction angle on the faces, degrees
// Pure function. s, side pressure at z, sv, vertical stress there, sm, side pressure at great depth, kPa.
export function narrowFill({ B, z, g, q, dl }) {
  if (!([B, z, g, q, dl].every((x) => Number.isFinite(x) && x > 0) && q < 60 && dl < 60)) throw new RangeError('inputs out of range');
  const K = 1 - Math.sin((q * Math.PI) / 180); const t = Math.tan((dl * Math.PI) / 180); const sm = (g * B) / (2 * t); const e = (2 * K * z * t) / B; const s = sm * (1 - Math.exp(-e)); return { K, t, e, sm, s, sv: s / K };
}
