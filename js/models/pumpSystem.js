// Pump against a pipe system. Pump at full speed: H = 40 - 0.004 Q^2 (Q in L/s, H in m). System: H = z + K Q^2.
//   z  static lift, m;  K  resistance of the pipes, m/(L/s)^2;  s  speed of the pump, % of full
// Pure function. At another speed the pump curve is 40 s^2 - 0.004 Q^2 (affinity laws). Q, H, friction at the operating point; power given to the water, kW. Q = 0 when the lift is too high.
export function pumpSystem({ z, K, s }) {
  if (!([z, K, s].every(Number.isFinite) && z >= 0 && K >= 0 && s > 0)) throw new RangeError('inputs out of range');
  const shut = 40 * (s / 100) ** 2; const Q = shut > z ? Math.sqrt((shut - z) / (0.004 + K)) : 0; const friction = K * Q * Q; const H = Q > 0 ? z + friction : shut;
  return { shut, Q, friction, H, power: (9.81 * Q * H) / 1000, pump: (q) => shut - 0.004 * q * q, system: (q) => z + K * q * q };
}
