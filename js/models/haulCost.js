// Cost of hauling by dump truck, with 50 working minutes in an hour.
//   C  load, m^3;  L  distance one way, km;  v1, v2  speeds loaded and empty, km/h;  f  loading, dumping and turning, min;  R  truck with driver, pesos an hour
// Pure function. cycle, min;  out, m^3/h;  cost, pesos/m^3.
export function haulCost({ C, L, v1, v2, f, R }) {
  if (!([C, L, v1, v2, f, R].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const go = (60 * L) / v1; const back = (60 * L) / v2; const cycle = go + back + f; const out = (50 * C) / cycle; return { go, back, cycle, out, cost: R / out };
}
