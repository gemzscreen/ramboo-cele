// Length of a spiral easement curve for comfort, with the usual rate of change of acceleration.
//   V  design speed, km/h;  R  radius of the circular curve, m
// Pure function. Ls = 0.036 V^3/R in m; rate is the change of centripetal acceleration it implies, m/s^3;
// S the spiral angle in degrees; p the throw, m.
export function spiralLength({ V, R }) {
  if (![V, R].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const Ls = (0.036 * V ** 3) / R; return { Ls, rate: (V / 3.6) ** 3 / (R * Ls), S: (90 * Ls) / (Math.PI * R), p: (Ls * Ls) / (24 * R) };
}
