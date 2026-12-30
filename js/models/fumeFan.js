// Fresh air that keeps a poisonous gas from an engine below its limit, steady state.
//   E  gas from the engine, g/h;  L  limit, mg/m^3;  K  factor for poor mixing
// Pure function. q, air with perfect mixing, Q, air of the fan, m^3/min.
export function fumeFan({ E, L, K }) {
  if (!([E, L, K].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (1000 * E) / (60 * L); return { q, Q: K * q };
}
