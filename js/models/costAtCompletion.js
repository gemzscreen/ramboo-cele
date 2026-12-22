// Earned value forecast.
//   B  budget at completion (million pesos)   w  work done (%)   AC  actual cost so far (million pesos)
// Pure function. EAC = B / CPI, CPI = EV / AC.
export function costAtCompletion({ B, w, AC }) {
  if (![B, w, AC].every((x) => Number.isFinite(x) && x > 0) || w > 100) throw new RangeError('invalid input');
  const EV = (B * w) / 100; const cpi = EV / AC;
  return { EV, cpi, eac: B / cpi, over: AC - EV };
}
