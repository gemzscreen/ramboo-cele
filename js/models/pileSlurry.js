// Bentonite slurry that holds a bored hole open. Bentonite 2.60, barite 4.20 in specific gravity.
//   mb  bentonite for each m^3 of water, kg;  r2  density wanted, kg/m^3;  z  depth of the hole, zw  water table below the ground, m
// Pure function. only, bentonite for each m^3 of water that gives r2 with no barite, kg;  r1, first density, kg/m^3;  x, barite for each m^3 of the first slurry, kg;  p, slurry pressure at the bottom, u, water pressure there, dp, difference, kPa.
export function pileSlurry({ mb, r2, z, zw }) {
  if (!([mb, r2, z].every((x) => Number.isFinite(x) && x > 0) && zw >= 0 && zw < z && r2 < 4200)) throw new RangeError('inputs out of range');
  const r1 = (1000 + mb) / (1 + mb / 2600); if (!(r2 > r1)) throw new RangeError('already denser'); const p = (9.81 * r2 * z) / 1000; const u = 9.81 * (z - zw); return { only: (r2 - 1000) / (1 - r2 / 2600), r1, x: (r2 - r1) / (1 - r2 / 4200), p, u, dp: p - u };
}
