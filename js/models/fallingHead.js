// Falling-head permeability test.
//   d  standpipe diameter, mm;  D  sample diameter, mm;  L  sample length, mm
//   h1, h2  heads at the start and the end, mm;  t  time between them, minutes
// Pure function. V in cm^3, k in 10^-4 cm/s, thalf (head falls to half of h1) in minutes.
export function fallingHead({ d, D, L, h1, h2, t }) {
  if (![d, D, L, h1, h2, t].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  if (!(h1 > h2)) throw new RangeError('the head must fall');
  const ratio = (d / D) ** 2; const ln = Math.log(h1 / h2);
  return { ratio, ln, V: ((Math.PI / 4) * d * d * (h1 - h2)) / 1000, k: ((ratio * (L / 10) * ln) / (t * 60)) * 1e4, thalf: (t * Math.LN2) / ln };
}
