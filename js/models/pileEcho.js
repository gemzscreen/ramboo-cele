// Depth to a flaw in a concrete pile from the echo of a hammer tap.
//   E  GPa;  p  density, kg/m^3;  t  time from the tap to the echo, ms
// Pure function. c, speed of the wave, m/s;  z, depth, m.
export function pileEcho({ E, p, t }) {
  if (!([E, p, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = Math.sqrt((1e9 * E) / p); return { c, z: (c * t) / 2000 };
}
