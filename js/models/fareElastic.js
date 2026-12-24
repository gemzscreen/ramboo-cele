// Passengers after a change of fare, with a constant elasticity of the demand.
//   Q  passengers a day;  p1, p2  fares, pesos;  e  elasticity without its minus sign
// Pure function. Q2, passengers a day;  I1, I2, income a day, pesos.
export function fareElastic({ Q, p1, p2, e }) {
  if (!([Q, p1, p2, e].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Q2 = Q * (p2 / p1) ** -e; return { Q2, I1: Q * p1, I2: Q2 * p2 };
}
