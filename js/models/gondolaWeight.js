// Roof beam of a suspended platform with a counterweight, tipping about the front support.
//   P  load of the rope, kN;  o  rope outside the support, b  counterweight behind the support, m
// Pure function. m, mass of the counterweight for four times the load, kg.
export function gondolaWeight({ P, o, b }) {
  if (!([P, o, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { m: (4000 * P * o) / (9.81 * b) };
}
