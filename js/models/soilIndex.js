// Index numbers for classifying a fine-grained soil.
//   LL, PL, w  liquid limit, plastic limit, natural water content (%)   F  passing the No. 200 sieve (%)
// Pure function. GI = (F - 35)[0.2 + 0.005(LL - 40)] + 0.01(F - 15)(PI - 10), AASHTO M 145.
export function soilIndex({ LL, PL, w, F }) {
  if (![LL, PL, w, F].every((x) => Number.isFinite(x) && x > 0) || PL >= LL || F > 100) throw new RangeError('invalid soil limits');
  const PI = LL - PL; const aLine = 0.73 * (LL - 20);
  const g1 = (F - 35) * (0.2 + 0.005 * (LL - 40)); const g2 = 0.01 * (F - 15) * (PI - 10);
  return { PI, LI: (w - PL) / PI, aLine, above: PI - aLine, g1, g2, GI: g1 + g2 };
}
