// Pressure at the top of a buried pipe from the soil and from one wheel that may stand to the side (Boussinesq point load).
//   W  wheel, kN;  z  depth, x  level distance from the pipe to the wheel, m;  g  soil, kN/m^3
// Pure function. ps, pw, p, pressures, kPa;  over, wheel pressure with the wheel straight above, kPa;  best, depth with the least pressure for a wheel straight above, m, least, that pressure, kPa.
export function wheelBeside({ W, z, x, g }) {
  if (!([W, z, g].every((a) => Number.isFinite(a) && a > 0) && Number.isFinite(x))) throw new RangeError('inputs out of range');
  const c = (3 * W) / (2 * Math.PI); const ps = g * z; const pw = (c * z ** 3) / Math.hypot(x, z) ** 5; const best = Math.cbrt((2 * c) / g); return { ps, pw, p: ps + pw, over: c / (z * z), best, least: g * best + c / (best * best) };
}
