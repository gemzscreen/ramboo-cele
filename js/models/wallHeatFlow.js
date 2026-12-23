// Heat through a wall of two layers.
//   t1, t2  thicknesses, mm;  k1, k2  conductivities, W/m.K;  A  area, m^2;  dT  difference of the surface temperatures, degrees C
// Pure function. R1, R2, m^2.K/W;  Q, W.
export function wallHeatFlow({ t1, k1, t2, k2, A, dT }) {
  if (!([t1, k1, t2, k2, A, dT].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R1 = t1 / (1000 * k1); const R2 = t2 / (1000 * k2); return { R1, R2, Q: (A * dT) / (R1 + R2) };
}
