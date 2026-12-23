// Round hollow shaft in torsion, and the solid shaft with the same largest stress.
//   D, d  outside and inside diameters, mm;  T  torque, kN.m
// Pure function. tau, largest shear stress, MPa;  Ds, diameter of the solid shaft, mm;  save, steel saved by the hollow shaft, percent.
export function hollowShaft({ D, d, T }) {
  if (!([D, d, T].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const J = (Math.PI * (D ** 4 - d ** 4)) / 32; const tau = (T * 1e6 * D) / 2 / J; const Ds = Math.cbrt((16e6 * T) / (Math.PI * tau));
  return { J, tau, tauIn: (tau * d) / D, Ds, save: 100 * (1 - (D * D - d * d) / (Ds * Ds)) };
}
