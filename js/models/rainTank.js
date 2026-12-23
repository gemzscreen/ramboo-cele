// Rain caught on a roof and kept for the dry season.
//   A  roof seen from above, m^2;  R  rain of the wet season, mm;  C  share that reaches the tank, percent;  n  people;  q  liters per person per day;  T  dry days
// Pure function. V, m^3 caught;  use, m^3 per day;  tank, m^3 for the dry days;  days, that the catch lasts;  roof, least roof for the tank, m^2.
export function rainTank({ A, R, C, n, q, T }) {
  if (!([A, R, C, n, q, T].every((x) => Number.isFinite(x) && x > 0) && C <= 100)) throw new RangeError('inputs out of range');
  const V = (A * R * C) / 1e5; const use = (n * q) / 1000; const tank = use * T; return { V, use, tank, days: V / use, roof: (1e5 * tank) / (R * C) };
}
