// Rapid sand filters: size when one filter is being washed, and water for washing.
//   Q  million liters a day;  n  filters;  v  filter speed, m/h;  w  washing speed, m/h;  t  washing time, minutes, each filter once a day
// Pure function. A, area of each filter, m^2;  Vw, water to wash one filter, m^3;  p, part of the daily water that goes into washing, %.
export function sandFilter({ Q, n, v, w, t }) {
  if (!([Q, n, v, w, t].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && n > 1)) throw new RangeError('inputs out of range');
  const A = (1000 * Q) / (24 * v * (n - 1)); const Vw = (A * w * t) / 60; return { A, Vw, p: (n * Vw) / (10 * Q) };
}
