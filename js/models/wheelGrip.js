// Tractor that tows a loaded wagon: steepest road before its driving wheels spin.
//   m  tractor, W  wagon, t;  d  share of the tractor's weight on driving wheels, percent;  u  grip;  f  rolling resistance, N per kN
// Pure function. P, largest pull at the wheels, kN;  G, grade, percent. Small slopes: weight taken as normal to the road.
export function wheelGrip({ m, W, d, u, f }) {
  if (!([m, W, d, u, f].every((x) => Number.isFinite(x) && x > 0) && d <= 100)) throw new RangeError('inputs out of range');
  const P = 9.81 * m * (d / 100) * u; const w = 9.81 * (m + W); return { P, w, R: (w * f) / 1000, G: (100 * P) / w - f / 10 };
}
