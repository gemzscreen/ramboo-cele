// Simple beam with a load that grows evenly from zero at the left support to w at the right one.
//   L  span, m;  w  kN/m
// Pure function. R1, R2, reactions, kN;  x, place of the largest moment from the left support, m;  M, largest moment, kN m.
export function rampBeam({ L, w }) {
  if (!([L, w].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R1 = (w * L) / 6; const x = L / Math.sqrt(3); return { R1, R2: (w * L) / 3, x, M: R1 * x - (w * x ** 3) / (6 * L) };
}
