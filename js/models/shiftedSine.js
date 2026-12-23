// Laplace transform of A e^(-at) sin(bt), read at a value of s.
//   A  amplitude;  a  1/s;  b  rad/s;  s  1/s
// Pure function. den;  Y.
export function shiftedSine({ A, a, b, s }) {
  if (!([A, a, b, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const den = (s + a) ** 2 + b * b; return { den, Y: (A * b) / den };
}
