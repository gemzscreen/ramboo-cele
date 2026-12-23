// Steel cantilever with a load between the wall and the free end. E = 200 GPa.
//   L  length, m;  a  distance of the load from the wall, m;  P  load, kN;  I  moment of inertia, 10^6 mm^4
// Pure function. ya, deflection at the load, mm;  yb, at the free end, mm;  R, push at the free end that brings it back to level, kN.
export function cantileverPoint({ L, a, P, I }) {
  if (!([L, a, P, I].every((x) => Number.isFinite(x) && x > 0) && a < L)) throw new RangeError('inputs out of range');
  const EI = 200 * I; const ya = (1000 * P * a ** 3) / (3 * EI); const slope = (P * a * a) / (2 * EI); const yb = ya + 1000 * slope * (L - a); return { EI, ya, slope, yb, R: (3 * EI * yb) / (1000 * L ** 3) };
}
