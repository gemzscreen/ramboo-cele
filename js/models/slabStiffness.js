// Radius of relative stiffness of a concrete pavement (Westergaard), Poisson ratio 0.15.
//   h  mm;  E  GPa;  k  modulus of subgrade reaction, MPa/m
// Pure function. D, stiffness of the slab, N mm;  l, radius of relative stiffness, mm.
export function slabStiffness({ h, E, k }) {
  if (!([h, E, k].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = (1000 * E * h ** 3) / (12 * (1 - 0.15 ** 2)); return { D, l: (D / (k / 1000)) ** 0.25 };
}
