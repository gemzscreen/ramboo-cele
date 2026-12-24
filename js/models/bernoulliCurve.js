// Bernoulli equation y' + Py = Qy^2 with y(0) = y0; u = 1/y makes it linear.
//   P, Q, y0, x
// Pure function. y, value at x;  u, its reciprocal.
export function bernoulliCurve({ P, Q, y0, x }) {
  if (!([P, Q, y0, x].every((x) => Number.isFinite(x) && x > 0) && Q * y0 < P)) throw new RangeError('inputs out of range');
  const c = 1 / y0 - Q / P; const u = Q / P + c * Math.exp(P * x); return { c, u, y: 1 / u };
}
