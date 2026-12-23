// Dry rodded density of gravel, its voids, and the sand that fills them.
//   V  bucket, L;  M0  empty, M1  full, kg;  G  bulk specific gravity, dry;  s  density of loose sand, kg/m^3;  x  extra sand, percent
// Pure function. d, kg/m^3;  e, voids, percent;  S, sand for 1 m^3 of rodded gravel, kg.
export function rodDensity({ V, M0, M1, G, s, x }) {
  if (!([V, M0, M1, G, s].every((x) => Number.isFinite(x) && x > 0) && M1 > M0 && x >= 0)) throw new RangeError('inputs out of range');
  const d = (1000 * (M1 - M0)) / V; const e = 100 * (1 - d / (1000 * G)); if (!(e > 0)) throw new RangeError('no voids'); return { d, e, S: (e / 100) * s * (1 + x / 100) };
}
