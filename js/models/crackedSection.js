// Rectangular reinforced concrete beam at service load: cracking moment and cracked transformed section.
//   b, h  section, mm;  d  effective depth, mm;  As  tension steel, mm^2;  n  modular ratio;  fc  MPa
// NSCP 2015 Section 419.2.3.1: fr = 0.62 sqrt(f'c), normal-weight concrete.
// Pure function. Mcr in kN.m, kd in mm, Icr and Ig in 10^6 mm^4.
export function crackedSection({ b, h, d, As, n, fc }) {
  if (![b, h, d, As, n, fc].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(d < h)) throw new RangeError('the steel must be inside the section');
  const fr = 0.62 * Math.sqrt(fc); const Ig = (b * h ** 3) / 12; const t = n * As; const kd = (Math.sqrt(t * t + 2 * b * t * d) - t) / b;
  return { fr, Ig: Ig / 1e6, Mcr: (fr * Ig) / (h / 2) / 1e6, t, kd, Icr: ((b * kd ** 3) / 3 + t * (d - kd) ** 2) / 1e6 };
}
