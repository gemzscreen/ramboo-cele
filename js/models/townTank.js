// Water in a tank through 24 hours that start at the beginning of the day use. The pump runs for the first tp hours and gives all the water of the day.
//   Q1, Q2  use by day and by night, L/s;  t  hours of the day use;  tp  hours of pumping;  h  hour shown
// Pure function. Qp, L/s;  S, storage needed, m^3;  at(h), water above the lowest level of the day, m^3;  now;  use and pump at the hour, L/s;  total, m^3.
export function townTank({ Q1, Q2, t, tp, h }) {
  if (!([Q1, Q2, t, tp].every((x) => Number.isFinite(x) && x > 0) && t < 24 && tp <= 24 && h >= 0 && h <= 24)) throw new RangeError('inputs out of range');
  const total = 3.6 * (Q1 * t + Q2 * (24 - t)); const Qp = total / 3.6 / tp; const raw = (x) => 3.6 * (Qp * Math.min(x, tp) - Q1 * Math.min(x, t) - Q2 * Math.max(0, x - t)); const marks = [0, t, tp, 24].map(raw); const low = Math.min(...marks);
  return { total, Qp, S: Math.max(...marks) - low, low, at: (x) => raw(x) - low, now: raw(h) - low, use: h < t ? Q1 : Q2, pump: h < tp ? Qp : 0 };
}
