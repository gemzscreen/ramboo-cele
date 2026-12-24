// Open manometer with two mercury loops and water between them, on a water pipe.
//   h2  mercury at the open loop, c  height of the water between the loops, h1  mercury at the first loop, a  first mercury level below the pipe, m;  mercury 13.6, water 9.81 kN/m^3
// Pure function. p1, pressure at the foot of the open mercury column, p2, at the top of the first loop's mercury, p3, at its lower mercury level, pA, in the pipe, kPa gauge;  hw, pA as a height of water, m.
export function twoLoopGauge({ h1, h2, a, c }) {
  if (!([h1, h2, a, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const g = 9.81; const p1 = 13.6 * g * h2; const p2 = p1 - g * c; const p3 = p2 + 13.6 * g * h1; const pA = p3 - g * a; return { p1, p2, p3, pA, hw: pA / g };
}
