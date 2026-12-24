// Two steps of the implicit (backward) Euler method for dT/dt = -k(T - A).
//   T0  first temperature, A  air, degrees C;  k  per hour;  h  step, hours
// Pure function. f = 1 + hk;  T1, T2, after one and two steps;  E, exact after two steps.
export function implicitCooling({ T0, A, k, h }) {
  if (!([T0, A, k, h].every((x) => Number.isFinite(x) && x > 0) && T0 > A)) throw new RangeError('inputs out of range');
  const f = 1 + h * k; return { f, T1: A + (T0 - A) / f, T2: A + (T0 - A) / (f * f), E: A + (T0 - A) * Math.exp(-2 * h * k) };
}
