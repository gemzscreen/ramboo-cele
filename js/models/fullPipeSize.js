// Diameter of a round drain that carries a flow just full, Manning.
//   Q  m^3/s;  n  roughness;  S  slope, m for each 1000 m
// Pure function. D, m;  V, m/s.
export function fullPipeSize({ Q, n, S }) {
  if (!([Q, n, S].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = ((Q * n * 4 ** (5 / 3)) / (Math.PI * Math.sqrt(S / 1000))) ** 0.375; return { D, V: (4 * Q) / (Math.PI * D * D) };
}
