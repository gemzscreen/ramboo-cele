// Sediment that settles in a reservoir.
//   A  catchment, km^2;  s  sediment, t/km^2 a year;  e  part that is trapped, percent;  d  dry density of the deposit, kg/m^3;  Vd  dead storage, Vt  whole storage, 10^6 m^3;  n  years
// Pure function. V, deposit a year, 10^3 m^3;  Y, years until the dead storage is used up;  p, storage lost after n years, percent.
export function reservoirSilt({ A, s, e, d, Vd, Vt, n }) {
  if (!([A, s, e, d, Vd, Vt, n].every((x) => Number.isFinite(x) && x > 0) && e <= 100 && Vd < Vt)) throw new RangeError('inputs out of range');
  const V = (A * s * e) / (100 * d); return { V, Y: (1000 * Vd) / V, p: (V * n) / (10 * Vt) };
}
