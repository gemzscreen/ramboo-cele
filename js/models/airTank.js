// Compressed air in a steel tank, ideal gas, R = 287 J/(kg.K), atmosphere 101.3 kPa.
//   V  volume, m^3;  p1, p2  gauge pressures before and after use, kPa;  T  temperature, C, the same before and after
// Pure function. Tk, K;  rho, kg/m^3;  gam, N/m^3;  m1, air at first, kg;  out, air used, kg;  free, its volume at the pressure of the atmosphere, m^3.
export function airTank({ V, p1, p2, T }) {
  if (!([V, p1].every((x) => Number.isFinite(x) && x > 0) && p2 >= 0 && p2 < p1 && T > -273)) throw new RangeError('inputs out of range');
  const Tk = T + 273; const rho = (p1 + 101.3) / (0.287 * Tk); const out = ((p1 - p2) * V) / (0.287 * Tk); return { Tk, rho, gam: 9.81 * rho, m1: rho * V, out, free: ((p1 - p2) * V) / 101.3 };
}
