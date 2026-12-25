// Differential chain hoist: two wheels fixed together, an endless chain and a loose pulley.
//   R, r  radii of the wheels, mm;  W  load, t;  h  lift, m;  F  real pull, N
// Pure function. n, travel of the chain divided by the lift;  P, pull without friction, N;  c, chain pulled, m;  e, efficiency, %.
export function chainHoist({ R, r, W, h, F }) {
  if (!([R, r, W, h, F].every((x) => Number.isFinite(x) && x > 0) && R > r)) throw new RangeError('inputs out of range');
  const n = (2 * R) / (R - r); const P = (9810 * W) / n; return { n, P, c: n * h, e: (100 * P) / F };
}
