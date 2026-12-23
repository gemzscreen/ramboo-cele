// Critically damped motion x'' + 2 w x' + w^2 x = 0, let go from rest.
//   x0  first position;  w  1/s;  t  s
// Pure function. x, position at t;  share, x/x0.
export function doorCloser({ x0, w, t }) {
  if (!([x0, w, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const share = (1 + w * t) * Math.exp(-w * t); return { share, x: x0 * share };
}
