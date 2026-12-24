// Three-bar truss with a load at its top joint, pin on the left and roller on the right, all bars alike, E = 200 GPa.
//   P  load, kN;  a  half of the span, h  height, m;  A  area of each bar, mm^2
// Pure function. L, inclined bar, m;  T, tie, S, inclined bars (compression), kN;  roll, movement of the roller, down, movement of the top joint, mm.
export function triangleTruss({ P, a, h, A }) {
  if (!([P, a, h, A].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = Math.hypot(a, h); const T = (P * a) / (2 * h); const S = (P * L) / (2 * h); const k = 1e6 / (200000 * A); return { L, T, S, roll: T * 2 * a * k, down: ((2 * S * S * L + T * T * 2 * a) / P) * k };
}
