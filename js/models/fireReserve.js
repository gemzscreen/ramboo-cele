// Water that a town keeps for fires, by the formula of the American fire underwriters in metric form.
//   P  people, thousands;  h  duration, hours;  u  use of a person, L/day
// Pure function. Q, fire flow, m^3/min;  V, reserve, m^3;  day, mean use of the town, m^3/day;  main, L/s on the day of most use (1.8 times the mean) with the fire;  N, fire streams of 0.9 m^3/min.
export function fireReserve({ P, h, u }) {
  if (!([P, h, u].every((x) => Number.isFinite(x) && x > 0) && P <= 200)) throw new RangeError('inputs out of range');
  const r = Math.sqrt(P); const Q = 3.86 * r * (1 - 0.01 * r); const day = P * u; return { Q, V: 60 * Q * h, day, most: 1.8 * day, main: (1.8 * day) / 86.4 + (1000 * Q) / 60, N: Math.ceil(Q / 0.9 - 1e-9) };
}
