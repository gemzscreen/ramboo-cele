// Air on a mountain at an even temperature, and the highest suction lift of a pump there. Water 9.80 kN/m^3, vapor pressure 1.23 kPa.
//   H  height above the sea, m;  T  degrees C
// Pure function. p, air pressure, kPa;  rho, density, kg/m^3;  hs, greatest suction lift without losses, m.
export function mountainPump({ H, T }) {
  if (!([H].every((x) => Number.isFinite(x) && x > 0) && T > -40)) throw new RangeError('inputs out of range');
  const K = T + 273.15; const x = (9.81 * H) / (287 * K); const p = 101.325 * Math.exp(-x); return { K, x, p, rho: (1000 * p) / (287 * K), hs: (p - 1.23) / 9.80 };
}
