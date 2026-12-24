// Tower crane on a free base: what it can lift at each reach.
//   P  load, C  counterweight, W  base and mast, on the middle line, J  long arm, kN;  r  reach, c, j  distances of the centers of C and J from the middle, b  half the base, m
// Pure function. M, moment toward the load (negative toward the counterweight), kN m;  Pt, load that tips it, kN;  F, safety with the load, Fb, safety against falling back without a load.
import { towerCrane } from './towerCrane.js';

export function trolleyCrane({ P, C, W, J, r, c, j, b }) {
  if (!([P, C, W, J, r, c, j, b].every((x) => Number.isFinite(x) && x > 0) && r > b && c > b && j > b)) throw new RangeError('inputs out of range');
  const o = towerCrane({ W, C, J, c, j, b, r, P }); return { M: o.M, B: o.B, Pt: o.Pt, F: o.Pt / P, Fb: (W * b + J * (j + b)) / (C * (c - b)), at: (x) => o.Pt * (r - b) / (x - b) };
}
