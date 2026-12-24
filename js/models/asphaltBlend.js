// Two asphalts blended to a wanted penetration (the logarithms add in proportion to the masses).
//   P1  hard, P2  soft, P  wanted penetration, tenths of a millimetre
// Pure function. a, share of the hard asphalt, %;  linear, wrong share with the penetrations themselves, %;  inverse, with their inverses, %.
export function asphaltBlend({ P1, P2, P }) {
  if (!([P1, P2, P].every((x) => Number.isFinite(x) && x > 0) && P1 < P && P < P2)) throw new RangeError('inputs out of range');
  return { a: (100 * Math.log(P2 / P)) / Math.log(P2 / P1), linear: (100 * (P2 - P)) / (P2 - P1), inverse: (100 * (1 / P - 1 / P2)) / (1 / P1 - 1 / P2) };
}
