// Clay for a road subgrade, mixed with sand so that less of it passes the No. 200 sieve.
//   F1, F2  passing the No. 200 sieve, clay and sand, percent;  LL, PI  of the clay, percent;  s  sand in the mixture, percent of the dry mass;  Pm  plasticity index of the mixture, percent
// Pure function. GI, group index of the clay;  x, sand that brings the mixture to 35 percent passing, percent;  F3, passing in the mixture, percent;  GIm, its group index from the plasticity term alone (A-2-6).
export function sandForSubgrade({ F1, F2, LL, PI, s, Pm }) {
  if (!([F1, F2, LL, PI, s, Pm].every((x) => Number.isFinite(x) && x > 0) && F1 > 35 && F2 < 35 && s < 100)) throw new RangeError('inputs out of range');
  const F3 = (F1 * (100 - s) + F2 * s) / 100; return { GI: (F1 - 35) * (0.2 + 0.005 * (LL - 40)) + 0.01 * (F1 - 15) * (PI - 10), x: (100 * (F1 - 35)) / (F1 - F2), F3, GIm: 0.01 * (F3 - 15) * (Pm - 10) };
}
