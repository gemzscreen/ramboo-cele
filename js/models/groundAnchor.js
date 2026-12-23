// Grouted anchor in dry sand behind a wall.
//   h  depth of the head, m;  a  slope below the level, degrees;  Lf, Lb  free and bonded length, m;  d  hole, mm;  y  kN/m^3;  q  friction angle, degrees;  K  pressure on the grout over the vertical stress;  FS;  p  level force each meter of wall needs, kN/m
// Pure function. z, depth of the middle of the bond, m;  sv, vertical stress there, kPa;  T, capacity, kN;  s, largest spacing, m.
export function groundAnchor({ h, a, Lf, Lb, d, y, q, K, FS, p }) {
  if (!([h, a, Lf, Lb, d, y, q, K, FS, p].every((x) => Number.isFinite(x) && x > 0) && a < 60 && q < 50)) throw new RangeError('inputs out of range');
  const A = (a * Math.PI) / 180; const z = h + (Lf + Lb / 2) * Math.sin(A); const sv = y * z; const area = (Math.PI * d * Lb) / 1000; const T = area * K * sv * Math.tan((q * Math.PI) / 180); return { z, sv, area, tau: T / area, T, s: (T * Math.cos(A)) / (FS * p) };
}
