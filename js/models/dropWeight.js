// Dynamic compaction of loose sand with a falling weight in a square pattern.
//   W  weight, t;  z  depth to improve, s  spacing, m;  n  factor of the sand;  N  drops at each point;  G  volume of one hole, m^3
// Pure function. h, height of the fall, m;  E, energy on 1 m^2, kJ/m^2;  S, mean lowering of the ground, mm.
export function dropWeight({ W, z, n, s, N, G }) {
  if (!([W, z, n, s, N, G].every((x) => Number.isFinite(x) && x > 0) && n < 2)) throw new RangeError('inputs out of range');
  const h = (z / n) ** 2 / W; return { h, E: (N * W * 9.81 * h) / (s * s), S: (1000 * G) / (s * s) };
}
