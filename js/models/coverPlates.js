// Rolled steel beam with a flat plate welded to the outside of each flange.
//   I0  inertia of the beam, 10^6 mm^4;  d  its depth, b, t  plate, mm;  M  kN m;  V  kN
// Pure function. I, 10^6 mm^4;  s, largest bending stress, MPa;  Q, first moment of a plate, mm^3;  q, shear flow between a plate and its flange, N/mm.
export function coverPlates({ I0, d, b, t, M, V }) {
  if (!([I0, d, b, t, M, V].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y = (d + t) / 2; const add = (2 * (b * t * y * y + (b * t ** 3) / 12)) / 1e6; const I = I0 + add; const Q = b * t * y; return { y, add, I, s: (M * (d / 2 + t)) / I, Q, q: (V * Q) / (1000 * I) };
}
