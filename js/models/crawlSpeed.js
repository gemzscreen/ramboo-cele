// Steady speed of a truck on a long grade: power = (rolling + grade force) v.
//   m  t;  P  power at the wheels, kW;  G  grade, %;  f  rolling resistance, N per kN
// Pure function. F, force, kN;  v, km/h.
export function crawlSpeed({ m, P, G, f }) {
  if (!([m, P, G, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = 9.81 * m; const F = (W * G) / 100 + (W * f) / 1000; return { W, F, v: (3.6 * P) / F };
}
