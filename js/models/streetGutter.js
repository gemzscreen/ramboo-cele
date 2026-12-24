// Water in the gutter of a street: triangle with a curb on one side (Manning).
//   T  width of the water, m;  x  cross slope, s  slope along the street, %;  k  Manning's n;  c  runoff coefficient;  i  rain, mm/h;  W  width of the strip that drains to it, m
// Pure function. y, depth at the curb, mm;  Q, flow, L/s;  L, length of street that brings this flow, m.
export function streetGutter({ T, x, s, k, c, i, W }) {
  if (!([T, x, s, k, c, i, W].every((x) => Number.isFinite(x) && x > 0) && c <= 1)) throw new RangeError('inputs out of range');
  const y = (T * x) / 100; const A = (T * y) / 2; const R = A / (y + Math.hypot(T, y)); const V = (R ** (2 / 3) * Math.sqrt(s / 100)) / k; const Q = 1000 * A * V; return { y: 1000 * y, A, R, V, Q, L: (3600 * Q) / (c * i * W) };
}
