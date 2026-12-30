// Ditch with a V-shaped section, both sides 1 vertical to z horizontal.
//   Q  flow, m^3/s;  z;  S  slope of the bed, percent;  n  Manning
// Pure function. y, depth of uniform flow, c, critical depth, m;  v, speed at y, m/s;  Fr;  Sc, critical slope, percent.
export function veeDitch({ Q, z, S, n }) {
  if (!([Q, z, S, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = z / (2 * Math.sqrt(1 + z * z)); const y = ((Q * n) / (z * k ** (2 / 3) * Math.sqrt(S / 100))) ** 0.375; const c = ((2 * Q * Q) / (9.81 * z * z)) ** 0.2; const v = Q / (z * y * y); return { k, y, c, v, Fr: v / Math.sqrt((9.81 * y) / 2), Sc: 100 * ((Q * n) / (z * c * c * (k * c) ** (2 / 3))) ** 2 };
}
