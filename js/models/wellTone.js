// Standing sound waves in a tube that is closed by water at the bottom.
//   T  temperature of the air, deg C;  d  rise of the frequency from one loud tone to the next, Hz
// Pure function. c, speed of sound, m/s;  L, depth of the water surface, m.
export function wellTone({ T, d }) {
  if (!([T, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = 331 + 0.6 * T; return { c, L: c / (2 * d) };
}
