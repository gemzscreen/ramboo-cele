// Cheapest speed of a loaded barge: cost per hour a + b v^3.
//   a  wages and rent, pesos per hour;  b  pesos per hour for (km/h)^3
// Pure function. v  km/h;  C, cost per kilometre at that speed, pesos.
export function bargeSpeed({ a, b }) {
  if (!([a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const v = Math.cbrt(a / (2 * b)); return { v, C: a / v + b * v * v };
}
