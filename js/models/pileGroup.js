// Group of square piles in clay, as separate piles and as one block.
//   nx, ny  piles in the two directions;  s  spacing, m;  d  side of a pile, m;  L  length, m;  cu  undrained cohesion, kPa;  al  adhesion factor
// Pure function. End bearing 9 cu for both. one, sum, block in kN;  allow, the smaller of sum and block over 3.
export function pileGroup({ nx, ny, s, d, L, cu, al }) {
  if (!([nx, ny, s, d, L, cu, al].every((x) => Number.isFinite(x) && x > 0) && s > d)) throw new RangeError('inputs out of range');
  const skin = al * cu * 4 * d * L; const tip = 9 * cu * d * d; const one = skin + tip; const sum = nx * ny * one; const B1 = (nx - 1) * s + d; const B2 = (ny - 1) * s + d; const side = 2 * (B1 + B2) * L * cu; const base = 9 * cu * B1 * B2; const block = side + base;
  return { skin, tip, one, sum, B1, B2, side, base, block, least: Math.min(sum, block), allow: Math.min(sum, block) / 3 };
}
