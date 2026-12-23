// Liquid limit from two trials in the Casagrande cup, on a straight flow line against the logarithm of the blows.
//   N1, w1 and N2, w2  blows and water content (%) of each trial;  PL  plastic limit, %
// Pure function. If, flow index (drop in water content for ten times the blows);  LL and PI in %;  It, toughness index.
export function liquidLimitTwo({ N1, w1, N2, w2, PL }) {
  if (!([N1, w1, N2, w2, PL].every((x) => Number.isFinite(x) && x > 0) && N2 > N1 && w1 > w2)) throw new RangeError('inputs out of range');
  const If = (w1 - w2) / Math.log10(N2 / N1); const LL = w1 - If * Math.log10(25 / N1); if (!(LL > PL)) throw new RangeError('the liquid limit is below the plastic limit');
  return { If, LL, PI: LL - PL, It: (LL - PL) / If };
}
