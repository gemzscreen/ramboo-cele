// Cost of the electricity of a pump in 30 days.
//   Q  m^3/h;  H  head, m;  eff  overall efficiency, %;  h  hours a day;  c  pesos for each kWh
// Pure function. useful and P, kW;  E, kWh;  cost, pesos.
export function pumpBill({ Q, H, eff, h, c }) {
  if (!([Q, H, eff, h, c].every((x) => Number.isFinite(x) && x > 0) && eff <= 100 && h <= 24)) throw new RangeError('inputs out of range');
  const useful = (9.81 * Q * H) / 3600; const P = useful / (eff / 100); const E = P * h * 30; return { useful, P, E, cost: E * c };
}
