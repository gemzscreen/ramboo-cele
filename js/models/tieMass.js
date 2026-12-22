// Total mass of column ties.
//   N  columns   H  length over which ties are placed (m)   s  spacing (mm)
//   Lc  cut length of one tie (m)   db  bar diameter (mm)   rho  density (kg/m3)
// Pure function. Ties per column = H/s + 1, a tie at each end.
export function tieMass({ N, H, s, Lc, db, rho }) {
  if (![N, H, s, Lc, db, rho].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const spaces = Math.round((H * 1000) / s);
  if (Math.abs(spaces * s - H * 1000) > 1e-6) throw new RangeError('spacing must divide the height evenly');
  const perColumn = spaces + 1;
  const length = N * perColumn * Lc;
  const unitMass = (Math.PI / 4) * (db / 1000) ** 2 * rho;
  return { perColumn, length, unitMass, mass: length * unitMass };
}
