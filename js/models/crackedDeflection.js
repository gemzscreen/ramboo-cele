// Simply supported rectangular concrete beam under service load: cracking moment, effective moment of inertia, immediate deflection at midspan.
//   b, h  mm;  L  m;  fc  MPa;  Icr  10^6 mm^4;  Ma  service moment at midspan from a uniform load, kN.m
// Pure function. Ig, Ie, 10^6 mm^4;  fr, Ec, MPa;  Mcr, kN.m;  drop, mm.
export function crackedDeflection({ b, h, L, fc, Icr, Ma }) {
  if (!([b, h, L, fc, Icr, Ma].every((x) => Number.isFinite(x) && x > 0) && Icr < (b * h ** 3) / 12e6 && Ma > (0.62 * Math.sqrt(fc) * b * h * h) / 6e6)) throw new RangeError('inputs out of range');
  const Ig = (b * h ** 3) / 12e6; const fr = 0.62 * Math.sqrt(fc); const Mcr = (fr * Ig * 2) / h; const k = (Mcr / Ma) ** 3; const Ie = k * Ig + (1 - k) * Icr; const Ec = 4700 * Math.sqrt(fc);
  return { Ig, fr, Mcr, k, Ie, Ec, drop: (5 * Ma * 1e6 * (1000 * L) ** 2) / (48 * Ec * Ie * 1e6) };
}
