// Lowest frequency of a stretched wire fixed at both ends.
//   T  tension, N;  L  length, m;  mu  mass, g for each meter
// Pure function. c, wave speed, m/s;  f, Hz.
export function stringPitch({ T, L, mu }) {
  if (!([T, L, mu].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const c = Math.sqrt((1000 * T) / mu); return { c, f: c / (2 * L) };
}
