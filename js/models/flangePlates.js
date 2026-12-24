// Moment connection of a steel beam with one plate on each flange (LRFD). E70 welds, 482 MPa.
//   M  factored moment, kN m;  d  beam depth, bp  plate width, a  weld leg, mm;  Fy  plate, MPa
// Pure function. T, force in a plate, kN;  t, least thickness for yielding, mm;  q, strength of a weld, kN/mm;  l, length of each of the two side welds, mm.
export function flangePlates({ M, d, bp, a, Fy }) {
  if (!([M, d, bp, a, Fy].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const T = (1000 * M) / d; const q = (0.75 * 0.6 * 482 * 0.707 * a) / 1000; return { T, t: (1000 * T) / (0.9 * Fy * bp), q, l: T / (2 * q) };
}
