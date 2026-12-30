// Forklift with a load whose center is farther out than the rated one. Tipping about the front axle.
//   Q  rated load, kg;  a  front axle to the face of the forks, b  rated distance, c  real distance of the center of the load from that face, mm
// Pure function. M, moment, kg m;  P, load allowed, kg.
export function forkliftReach({ Q, a, b, c }) {
  if (!([Q, a, b, c].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { M: (Q * (a + b)) / 1000, P: (Q * (a + b)) / (a + c) };
}
