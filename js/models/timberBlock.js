// Block of timber 50 by 50 by 200 mm, weighed, crushed along the grain, then dried in an oven.
//   m1  mass at the test, g;  m0  mass oven-dry, g;  P  largest load, kN
// Pure function. mc, moisture content, percent;  sg, specific gravity from the dry mass and the volume at the test;  sc, crushing strength, MPa;  rho, density at the test, kg/m^3.
export function timberBlock({ m1, m0, P }) {
  if (!([m1, m0, P].every((x) => Number.isFinite(x) && x > 0) && m1 > m0)) throw new RangeError('inputs out of range');
  return { mc: (100 * (m1 - m0)) / m0, sg: m0 / 500, sc: P / 2.5, rho: 2 * m1 };
}
