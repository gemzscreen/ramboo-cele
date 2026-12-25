// Oedometer test read with the square root of time, sample and layer drained at both faces, T90 = 0.848.
//   h  mean height of the sample, mm;  t  time to 90%, min;  m  volume compressibility, 10^-3 m^2/kN;  H  thickness of the layer, m
// Pure function. c, coefficient of consolidation, m^2/year;  k, permeability, 10^-10 m/s;  y, time to 90% in the field, years.
export function rootTime({ h, t, m, H }) {
  if (!([h, t, m, H].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const u = (0.848 * h * h) / (4 * t); const c = u * 0.5256; return { c, k: (u / 60) * m * 9.81 * 10, y: (0.848 * H * H) / (4 * c) };
}
