// Group index (AASHTO M 145) of a clay before and after lime, and the lime for a square metre.
//   F  passing No. 200, LL, PL  before, LL2, PL2  after, %;  t  layer, mm;  g  dry density, kg/m^3;  c  lime, % of the dry soil
// Pure function. PI, PI2, %;  G1, G2, group indices before rounding;  m, lime, kg per m^2.
export function limeSubgrade({ F, LL, PL, LL2, PL2, t, g, c }) {
  if (!([F, LL, PL, LL2, PL2, t, g, c].every((x) => Number.isFinite(x) && x > 0) && F > 35 && LL >= 40 && LL2 >= 40 && LL - PL >= 10 && LL2 - PL2 >= 10 && F <= 100)) throw new RangeError('inputs out of range');
  const gi = (l, p) => (F - 35) * (0.2 + 0.005 * (l - 40)) + 0.01 * (F - 15) * (p - 10); return { PI: LL - PL, PI2: LL2 - PL2, G1: gi(LL, LL - PL), G2: gi(LL2, LL2 - PL2), m: ((t / 1000) * g * c) / 100 };
}
