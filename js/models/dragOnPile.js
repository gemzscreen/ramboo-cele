// Round pile through a settling fill into clay: drag of the fill, strength of the pile in the clay, load it may take.
//   d  m;  H  fill, m;  g  its unit weight, kN/m^3;  k  friction over vertical stress in the fill;  L  length in clay, m;  c  undrained strength, kPa;  a  adhesion factor;  F  factor of safety
// Pure function. D, drag, kN;  S, side, T, tip, U, both, kN;  A, load from the building, kN.
export function dragOnPile({ d, H, g, k, L, c, a, F }) {
  if (!([d, H, g, k, L, c, a, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const p = Math.PI * d; const D = (k * g * H * H * p) / 2; const S = a * c * p * L; const T = (9 * c * Math.PI * d * d) / 4; const U = S + T; const A = U / F - D; if (!(A > 0)) throw new RangeError('the drag takes it all'); return { p, D, S, T, U, A };
}
