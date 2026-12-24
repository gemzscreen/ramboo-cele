// Net heat radiated from a surface to large surroundings.
//   e  emissivity;  A  m^2;  T1, T2  surface and surroundings, degrees C
// Pure function. K1, K2, kelvin;  Q, kW.
export function radiantHeat({ e, A, T1, T2 }) {
  if (!([e, A, T1, T2].every((x) => Number.isFinite(x) && x > 0) && e <= 1 && T1 > T2)) throw new RangeError('inputs out of range');
  const K1 = T1 + 273; const K2 = T2 + 273; return { K1, K2, Q: (5.67e-11 * e * A * (K1 ** 4 - K2 ** 4)) };
}
