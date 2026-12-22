// Net amount due on a progress billing.
//   C  contract price (million pesos)   p0, p1  accomplishment billed before and to date (%)
//   adv  advance payment (% of contract), recouped in proportion   ret  retention (%)
// Pure function.
export function progressBilling({ C, p0, p1, adv, ret }) {
  if (![C, p0, p1, adv, ret].every((x) => Number.isFinite(x) && x > 0) || p1 <= p0 || p1 > 100 || adv + ret >= 100) throw new RangeError('invalid input');
  const gross = (C * (p1 - p0)) / 100; const recoup = (gross * adv) / 100; const retained = (gross * ret) / 100;
  return { gross, recoup, retained, net: gross - recoup - retained };
}
