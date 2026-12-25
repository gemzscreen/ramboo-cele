// Solid on a circular floor whose cuts at right angles to one diameter are isosceles triangles.
//   r  radius of the floor, m;  k  height of a cut divided by its base
// Pure function. V, volume, m^3.
export function slicedTent({ r, k }) {
  if (!([r, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { V: (8 * k * r ** 3) / 3 };
}
