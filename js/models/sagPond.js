// Water on a sagged rectangular roof with level edges: depth d sin(pi x/a) sin(pi y/b).
//   a, b  m;  d  depth in the middle, mm
// Pure function. V  m^3;  W  weight, kN;  mean, mean depth, mm.
export function sagPond({ a, b, d }) {
  if (!([a, b, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = (4 * a * b * d) / (1000 * Math.PI ** 2); return { V, W: 9.81 * V, mean: (4 * d) / Math.PI ** 2 };
}
