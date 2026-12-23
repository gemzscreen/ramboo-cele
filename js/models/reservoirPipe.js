// Flow in one pipe between two reservoirs, with a sharp entrance (0.5) and an exit (1.0) loss.
//   H  difference of the water levels, m;  D  diameter, mm;  L  length, m;  f  Darcy friction factor
// Pure function. Velocity in m/s, discharge in L/s, heads in m.
export function reservoirPipe({ H, D, L, f, g = 9.81 }) {
  if (![H, D, L, f, g].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('all inputs must be positive');
  const d = D / 1000; const kf = (f * L) / d;
  const velocityHead = H / (kf + 1.5);
  const V = Math.sqrt(2 * g * velocityHead);
  return { V, Q: 1000 * V * (Math.PI * d * d) / 4, velocityHead, entrance: 0.5 * velocityHead, hf: kf * velocityHead, exit: velocityHead, frictionShare: (100 * kf) / (kf + 1.5) };
}
