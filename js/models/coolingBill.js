// Monthly bill of an air conditioner.
//   Q  heat taken out, kW;  e  coefficient of performance;  h  hours a day;  p  pesos per kWh;  26 working days
// Pure function. W, electric power, kW;  E  kWh;  C, pesos.
export function coolingBill({ Q, e, h, p }) {
  if (!([Q, e, h, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = Q / e; const E = W * h * 26; return { W, E, C: E * p };
}
