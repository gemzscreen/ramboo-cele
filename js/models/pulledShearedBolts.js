// Bolts that are pulled and sheared at once by an inclined force through the center of the group (NSCP 2015, 510.3.7, LRFD). A325 bolts with threads in the shear plane: 620 and 372 MPa.
//   P  factored force, kN;  q  angle between the force and the axis of the bolts, degrees;  n  bolts of D mm
// Pure function. V, T, shear and tension, kN;  fv, shear stress, Fn, reduced nominal tensile stress, MPa;  R, design tension strength of the group, kN.
export function pulledShearedBolts({ P, q, n, D }) {
  if (!([P, q, n, D].every((x) => Number.isFinite(x) && x > 0) && q < 90)) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4; const V = P * Math.sin((q * Math.PI) / 180); const T = P * Math.cos((q * Math.PI) / 180); const fv = (1000 * V) / (n * A); if (fv > 0.75 * 372) throw new RangeError('fails in shear'); const Fn = Math.min(620, 1.3 * 620 - (620 / (0.75 * 372)) * fv); return { A, V, T, fv, Fn, R: (0.75 * Fn * n * A) / 1000 };
}
