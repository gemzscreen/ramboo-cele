// Years for a deposit to reach a sum when interest is added without pause.
//   P, F  thousand pesos;  r  % a year
// Pure function. t, years;  e, effective rate, %.
export function continuousGrowth({ P, F, r }) {
  if (!([P, F, r].every((x) => Number.isFinite(x) && x > 0) && F > P)) throw new RangeError('inputs out of range');
  return { t: (100 * Math.log(F / P)) / r, e: 100 * (Math.exp(r / 100) - 1) };
}
