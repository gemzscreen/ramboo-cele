// Width of water on a pavement beside a curb, uniform cross slope: Q = (0.376/n) Sx^(5/3) S^(1/2) T^(8/3).
//   Q  L/s;  n  Manning;  Sx, S  cross and long slopes, percent
// Pure function. T, spread, m;  y, depth at the curb, mm.
export function gutterSpread({ Q, n, Sx, S }) {
  if (!([Q, n, Sx, S].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = Sx / 100; const X = ((Q / 1000) * n) / (0.376 * x ** (5 / 3) * Math.sqrt(S / 100)); const T = X ** 0.375; return { X, T, y: 1000 * T * x };
}
