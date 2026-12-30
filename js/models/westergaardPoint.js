// Point load on layered ground (Westergaard, Poisson's ratio zero) and on uniform ground (Boussinesq).
//   Q  kN;  z  depth, r  distance to the side, m
// Pure function. a, stress under the load, b, stress to the side, both Westergaard;  B, stress to the side by Boussinesq, kPa.
export function westergaardPoint({ Q, z, r }) {
  if (!([Q, z, r].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const k = r / z; const a = Q / (Math.PI * z * z); return { k, a, b: a / (1 + 2 * k * k) ** 1.5, A: 1.5 * a, B: (1.5 * a) / (1 + k * k) ** 2.5 };
}
