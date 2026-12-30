// Beam fixed at A with a hinge at B and a roller at C; uniform load on the hung part BC only.
//   a  length of AB, L  of BC, m;  w  load, kN/m;  B  bending stiffness EI, kN m^2
// Pure function. Q, force in the hinge, kN;  M, fixed-end moment, kN m;  h, drop of the hinge, s, deflection of BC alone at its middle, d, whole deflection there, mm.
export function hingeDrop({ a, L, w, B }) {
  if (!([a, L, w, B].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Q = (w * L) / 2; const h = (1000 * Q * a ** 3) / (3 * B); const s = (5000 * w * L ** 4) / (384 * B); return { Q, M: Q * a, h, s, d: h / 2 + s };
}
