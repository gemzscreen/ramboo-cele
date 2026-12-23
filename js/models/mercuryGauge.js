// Open U-tube with mercury (specific gravity 13.6) on a pipe that carries fresh water; the leg to the pipe is full of water.
//   a  mercury in the leg to the pipe, below the pipe center, m;  h  difference of the mercury levels, m;  dp  rise of the pressure, kPa
// Pure function. p, gauge pressure, and abs, absolute pressure, kPa (air at 101.3 kPa);  h2, difference of levels after the rise, m. Both legs have the same bore.
export function mercuryGauge({ a, h, dp }) {
  if (!([a, h, dp].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = 9.81 * (13.6 * h - a); if (!(p > 0)) throw new RangeError('no pressure in the pipe'); const dh = dp / (9.81 * (13.6 - 0.5));
  return { p, abs: p + 101.3, dh, h2: h + dh };
}
