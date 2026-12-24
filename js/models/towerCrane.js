// Tower crane that stands freely on a square base. The arm with the counterweight points to the back.
//   W  base and mast, on the middle line, C  counterweight, J  long arm, kN;  c, j  distances of their centers from the middle, b  half the base, r  reach, m;  P  load, kN
// Pure function. B, moment toward the counterweight without a load, M, moment toward the load, kN m;  Pt, load that tips the crane, kN.
export function towerCrane({ W, C, J, c, j, b, r, P }) {
  if (!([W, C, J, c, j, b, r, P].every((x) => Number.isFinite(x) && x > 0) && r > b)) throw new RangeError('inputs out of range');
  const B = C * c - J * j; return { B, M: P * r - B, Pt: (W * b + C * (c + b) + J * (b - j)) / (r - b), Bt: (W * b - C * (c - b) + J * (j + b)) };
}
