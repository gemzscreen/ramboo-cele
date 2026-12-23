// Storage between a pump and a town that uses water at one rate by day and at another by night.
//   Q1, Q2  use by day and by night, L/s;  t  hours of the day rate
// Pure function. Qp, steady pumping over 24 h, L/s;  S, storage for it, m^3;  total, use in 24 h, m^3;  Sd, storage when all the water is pumped in the day hours, m^3;  Qd, pumping then, L/s.
export function dayNightTank({ Q1, Q2, t }) {
  if (!([Q1, Q2, t].every((x) => Number.isFinite(x) && x > 0) && Q1 > Q2 && t < 24)) throw new RangeError('inputs out of range');
  const Qp = (Q1 * t + Q2 * (24 - t)) / 24; return { Qp, S: 3.6 * (Q1 - Qp) * t, total: 86.4 * Qp, Sd: 3.6 * Q2 * (24 - t), Qd: (24 * Qp) / t };
}
