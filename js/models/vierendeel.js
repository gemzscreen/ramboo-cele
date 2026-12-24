// Girder of four equal panels with stiff joints and no diagonals, equal loads at the three inner joints. Approximate analysis: points of zero moment at the middle of every chord panel and post, shear shared equally by the chords.
//   P  load at a joint, kN;  a  panel, h  between the chords, m
// Pure function. V, shear in the end panel, kN;  Mc, moment at the end of a chord there, kN m;  N1, N2, chord force in the first and second panel, kN;  Q, shear in the first inner post, kN;  Mp, moment at its end, kN m.
export function vierendeel({ P, a, h }) {
  if (!([P, a, h].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const V = 1.5 * P; const N1 = (V * a) / 2 / h; const N2 = (V * 1.5 * a - (P * a) / 2) / h; const Q = N2 - N1; return { V, Mc: (V * a) / 4, N1, N2, Q, Mp: (Q * h) / 2 };
}
