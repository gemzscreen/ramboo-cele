// Roof in the shape of a paraboloid: y = h (x/a)^2 turned about its axis.
//   a  radius at the rim, h  rise, m
// Pure function. S, curved area, m^2;  cone, area of a cone with the same rim and rise, m^2.
export function bowlRoof({ a, h }) {
  if (!([a, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { S: ((Math.PI * a) / (6 * h * h)) * ((a * a + 4 * h * h) ** 1.5 - a ** 3), cone: Math.PI * a * Math.hypot(a, h) };
}
