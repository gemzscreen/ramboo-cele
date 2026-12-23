// Rectangular channel with the least lining for its flow: width = twice the depth. Manning, SI.
//   Q  flow, m^3/s;  n  roughness;  S  slope, m for each 1000 m
// Pure function. y, depth, m;  V, m/s;  trap, wetted perimeter of a half-hexagon section with the same area, m.
export function bestChannel({ Q, n, S }) {
  if (!([Q, n, S].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y = ((Q * n * 2 ** (2 / 3)) / (2 * Math.sqrt(S / 1000))) ** 0.375; const A = 2 * y * y; return { y, b: 2 * y, A, R: y / 2, V: Q / A, P: 4 * y, trap: 2 * Math.sqrt(Math.sqrt(3) * A) };
}
