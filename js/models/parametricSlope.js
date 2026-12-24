// Curve x = a t^2, y = b t^3 - c t at t = T.
// Pure function. xt, yt, first derivatives by t;  p, dy/dx;  dp, derivative of dy/dx by t;  q, second derivative of y by x.
export function parametricSlope({ a, b, c, T }) {
  if (!([a, b, c, T].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const xt = 2 * a * T; const yt = 3 * b * T * T - c; const dp = (3 * b) / (2 * a) + c / (2 * a * T * T); return { xt, yt, p: yt / xt, dp, q: dp / xt };
}
