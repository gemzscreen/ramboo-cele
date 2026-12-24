// Curling stress of a concrete pavement at the edge (Westergaard and Bradbury): C E a dT / 2.
//   E  GPa;  a  10^-6 per degree;  dT  top warmer than the bottom, degrees C;  C  coefficient of the slab length
// Pure function. s, stress at the bottom of the edge, MPa.
export function slabCurl({ E, a, dT, C }) {
  if (!([E, a, dT, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { s: (C * E * a * dT) / 2000 };
}
