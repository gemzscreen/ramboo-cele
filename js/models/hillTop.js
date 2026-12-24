// Car that passes the top of a hill and then the bottom of a dip, both arcs of the same radius.
//   m  kg;  V  km/h;  R  m;  g = 9.81
// Pure function. a, m/s^2;  N1, force of the road at the top, N2, at the bottom, kN;  Vf, speed at which the car leaves the road at the top, km/h.
export function hillTop({ m, V, R }) {
  if (!([m, V, R].every((x) => Number.isFinite(x) && x > 0) && (V / 3.6) ** 2 / R <= 9.81)) throw new RangeError('inputs out of range');
  const a = (V / 3.6) ** 2 / R; return { a, W: (m * 9.81) / 1000, N1: (m * (9.81 - a)) / 1000, N2: (m * (9.81 + a)) / 1000, Vf: 3.6 * Math.sqrt(9.81 * R) };
}
