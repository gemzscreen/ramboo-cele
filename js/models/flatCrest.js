// Part of a crest curve whose grade is too small to drain along the road.
//   g1  up, g2  down (as a positive number), s  least grade for drainage, %;  L  length of the curve, m
// Pure function. K, m for 1% change of grade;  x1, x2, ends of the flat part from the start, F, its length, m.
export function flatCrest({ g1, g2, s, L }) {
  if (!([g1, g2, s, L].every((x) => Number.isFinite(x) && x > 0) && s <= g1 && s <= g2)) throw new RangeError('inputs out of range');
  const K = L / (g1 + g2); return { K, x1: K * (g1 - s), x2: K * (g1 + s), F: 2 * s * K };
}
