// Square prestressed concrete tie with 140 mm^2 strands of 1860 MPa on its axis, gross section.
//   n  strands;  s  stress in the strands after losses, MPa;  a  side, mm;  N  pull, kN;  f  tension at which the concrete cracks, MPa
// Pure function. P, prestress, K, cracking pull, Q, strength of the strands, kN;  c, compression left under N, MPa;  q, Q divided by K.
export function prestressedTie({ n, s, a, N, f }) {
  if (!([n, s, a, N, f].every((x) => Number.isFinite(x) && x > 0) && 1000 * N < 140 * n * s)) throw new RangeError('inputs out of range');
  const P = (140 * n * s) / 1000; const K = P + (f * a * a) / 1000; const Q = (140 * n * 1860) / 1000; return { P, c: (1000 * (P - N)) / (a * a), K, Q, q: Q / K };
}
