// Largest charge of explosive for a limit of the ground vibration: v = K (R/sqrt W)^(-b).
//   v  limit, mm/s;  R  distance, m;  K, b  constants of the site
// Pure function. s, scaled distance, m/kg^0.5;  W, charge for each delay, kg.
export function blastShake({ v, R, K, b }) {
  if (!([v, R, K, b].every((x) => Number.isFinite(x) && x > 0) && v < K)) throw new RangeError('inputs out of range');
  const s = (K / v) ** (1 / b); return { s, W: (R / s) ** 2 };
}
