// Stress below the center of a uniform round or ring-shaped load on deep soil, Boussinesq.
//   q  pressure, kPa;  R  radius, z  depth, Ri  radius of the hole, m;  k  share of the pressure, percent
// Pure function. s, below the full circle, sr, below the ring, kPa;  zk, depth where the full circle leaves k percent, m.
export function roundLoadStress({ q, R, z, Ri, k }) {
  if (!([q, R, z, k].every((x) => Number.isFinite(x) && x > 0) && Ri >= 0 && Ri < R && k < 100)) throw new RangeError('inputs out of range');
  const I = (a) => 1 - (1 + (a / z) ** 2) ** -1.5; return { s: q * I(R), sr: q * (I(R) - I(Ri)), zk: R / Math.sqrt((1 - k / 100) ** (-2 / 3) - 1) };
}
