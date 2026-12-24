// Close-coiled helical spring of round wire under an axial load.
//   D  mean diameter of the coils, d  wire, mm;  n  working coils;  P  load, N;  h  drop of the load, mm;  G  GPa
// Pure function. tau, largest shear stress with the direct shear, MPa;  y, shortening at rest, ym, largest shortening after the drop, mm.
export function coilSpring({ D, d, n, P, h, G }) {
  if (!([D, d, n, P, h, G].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const tw = (8 * P * D) / (Math.PI * d ** 3); const y = (8 * P * D ** 3 * n) / (1000 * G * d ** 4); return { tw, dir: (4 * P) / (Math.PI * d * d), tau: tw * (1 + d / (2 * D)), y, ym: y + Math.sqrt(y * y + 2 * h * y) };
}
