// Spillway model run at the same Froude number, with water in both.
//   n  length scale (prototype / model);  Qp  prototype discharge, m^3/s;  Vm  model velocity, m/s;  Fm  model force, N
// Pure function. Qm in L/s, Vp in m/s, Fp in kN.
export function froudeModel({ n, Qp, Vm, Fm }) {
  if (!([n, Qp, Vm, Fm].every((x) => Number.isFinite(x) && x > 0) && n > 1)) throw new RangeError('inputs out of range');
  return { Qm: (1000 * Qp) / n ** 2.5, Vp: Vm * Math.sqrt(n), Fp: (Fm * n ** 3) / 1000 };
}
