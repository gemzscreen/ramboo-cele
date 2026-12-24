// Pressuremeter test in clay: a rubber cell swells in a bore hole.
//   V0  volume of the cell, V1, V2  water pushed in at the start and the end of the straight part, cm^3;  p1, p2  pressures there, pl  limit pressure, kPa;  z  depth, zw  water table, m;  w  unit weight, kN/m^3
// Pure function. E, modulus with Poisson's ratio 0.33, cu, undrained strength with (pl - p1)/5.5, kPa;  K, coefficient of earth pressure at rest.
export function pressureProbe({ V0, V1, V2, p1, p2, pl, z, zw, w }) {
  if (!([V0, V1, V2, p1, p2, pl, z, zw, w].every((x) => Number.isFinite(x) && x > 0) && V2 > V1 && p2 > p1 && pl > p2 && z > zw)) throw new RangeError('inputs out of range');
  const Vm = V0 + (V1 + V2) / 2; const E = (2.66 * Vm * (p2 - p1)) / (V2 - V1); const st = w * z; const uw = 9.81 * (z - zw); if (!(p1 > uw && st > uw)) throw new RangeError('inputs out of range'); return { Vm, E, cu: (pl - p1) / 5.5, st, uw, K: (p1 - uw) / (st - uw) };
}
