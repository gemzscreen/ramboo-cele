// Sieve analysis of 500 g of dry soil.
//   m4, m10, m40, m100, m200  grams kept on the No. 4, 10, 40, 100 and 200 sieves; the rest is in the pan
// Pure function. Percent passing the No. 40 and No. 100, percent of sand (No. 4 to No. 200), and D30 in mm on the semilog curve between the two sieves.
export function sieveCurve({ m4, m10, m40, m100, m200 }) {
  if (!([m4, m10, m40, m100, m200].every((x) => Number.isFinite(x) && x > 0) && m4 + m10 + m40 + m100 + m200 < 500)) throw new RangeError('inputs out of range');
  const P40 = 100 - (m4 + m10 + m40) / 5; const P100 = P40 - m100 / 5; if (!(P40 > 30 && P100 < 30)) throw new RangeError('D30 is outside the two sieves');
  const part = (30 - P100) / (P40 - P100);
  return { P40, P100, pan: 500 - m4 - m10 - m40 - m100 - m200, sand: (m10 + m40 + m100 + m200) / 5, part, D30: 0.15 * (0.425 / 0.15) ** part };
}
