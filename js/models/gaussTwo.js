// Volume from a flow that dies away, q = q0 e^(-t/T), from 0 to b, by two-point Gauss quadrature.
//   q0  L/s;  T, b  minutes
// Pure function. t1, t2, points, minutes;  q1, q2, L/s;  V, exact, m^3.
export function gaussTwo({ q0, T, b }) {
  if (!([q0, T, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = (t) => q0 * Math.exp(-t / T); const t1 = (b / 2) * (1 - 1 / Math.sqrt(3)); const t2 = b - t1; return { t1, t2, q1: q(t1), q2: q(t2), V: 0.03 * b * (q(t1) + q(t2)), exact: 0.06 * q0 * T * (1 - Math.exp(-b / T)) };
}
