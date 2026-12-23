// Vertical stress increase in the ground from a point load (Boussinesq).
//   Q  load, kN;  z  depth, m;  r  horizontal distance from the load, m;  p  target stress, kPa
// Pure function. zp is the depth right below the load where the increase is p.
export function pointLoadStress({ Q, z, r, p }) {
  if (![Q, z, p].every((x) => Number.isFinite(x) && x > 0) || !(r >= 0)) throw new RangeError('Q, z and p must be positive and r must not be negative');
  const below = (3 * Q) / (2 * Math.PI * z * z);
  return { below, aside: below / (1 + (r / z) ** 2) ** 2.5, zp: Math.sqrt((3 * Q) / (2 * Math.PI * p)) };
}
