// Two loads on one rope over a solid round pulley; the rope does not slip, and the bearing has no friction.
//   A, B  heavier and lighter load, kg;  M  pulley, kg;  h  drop from rest, m
// Pure function. a, m/s^2;  v, speed after the drop, m/s;  Ta, Tb, rope at each load, N.
export function twoLoads({ A, B, M, h }) {
  if (!([A, B, M, h].every((x) => Number.isFinite(x) && x > 0) && A > B)) throw new RangeError('inputs out of range');
  const a = (9.81 * (A - B)) / (A + B + M / 2); return { a, v: Math.sqrt(2 * a * h), Ta: A * (9.81 - a), Tb: B * (9.81 + a) };
}
