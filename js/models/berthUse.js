// Share of the year in which the berths of a port are taken.
//   N  ships a year;  c  cargo of a ship, t;  g  cranes at a ship;  r  t/h for each crane;  a  hours to come and go;  b  berths;  o  working hours a year
// Pure function. s, hours of one ship;  u, %.
export function berthUse({ N, c, g, r, a, b, o }) {
  if (!([N, c, g, r, a, b, o].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const s = c / (g * r) + a; return { s, u: (100 * N * s) / (b * o) };
}
