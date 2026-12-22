// Salt left in a well-stirred tank flushed with fresh water at constant volume.
//   V  tank volume (L)   r  inflow = outflow (L/min)   S0  initial salt (kg)   t  time (min)
// Pure function. dS/dt = -(r/V)S, so S = S0 exp(-rt/V).
export function tankFlush({ V, r, S0, t }) {
  if (![V, r, S0].every((x) => Number.isFinite(x) && x > 0) || !(Number.isFinite(t) && t >= 0)) throw new RangeError('invalid tank input');
  const x = (r * t) / V;
  return { x, S: S0 * Math.exp(-x) };
}
