// Inert gas that leaks into a tank and mixes with the air at once.
//   V  volume, m^3;  Q  leak, L/min
// Pure function. t, minutes until the oxygen falls from 20.9% to 19.5%.
export function argonLeak({ V, Q }) {
  if (!([V, Q].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { t: ((1000 * V) / Q) * Math.log(20.9 / 19.5) };
}
