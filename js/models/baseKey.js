// Retaining wall with a key under its base; Rankine passive push of level dry sand in front, from its surface to the bottom of the key.
//   N  vertical force, Pa  push, kN;  u  friction factor;  q  friction angle, degrees;  g  kN/m^3;  t  sand above the underside of the base, k  key below it, m
// Pure function. F, safety with friction alone;  Kp;  Pp, passive push with the key, kN;  k0, least key for a safety of 1.5, m (0 when none is needed).
export function baseKey({ N, Pa, u, q, g, t, k }) {
  if (!([N, Pa, u, q, g, t].every((x) => Number.isFinite(x) && x > 0) && k >= 0 && q < 60)) throw new RangeError('inputs out of range');
  const Kp = Math.tan(((45 + q / 2) * Math.PI) / 180) ** 2; const need = 1.5 * Pa - u * N; return { F: (u * N) / Pa, Kp, need, P0: (Kp * g * t * t) / 2, Pp: (Kp * g * (t + k) ** 2) / 2, k0: Math.max(0, Math.sqrt(Math.max(0, (2 * need) / (Kp * g))) - t) };
}
