// Weighted creep below a dam with a flat base and one sheet pile (Lane): upright ways count whole, level ways one third.
//   b  base, d  sheet pile, h  difference of the water levels, m;  C  ratio that the soil needs
// Pure function. W, weighted creep length, m;  R, ratio;  hm, largest safe difference, m;  dn, sheet pile needed for h, m (negative when none is needed).
export function laneCreep({ b, d, h, C }) {
  if (!([b, d, h, C].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const W = 2 * d + b / 3; return { W, R: W / h, hm: W / C, dn: (C * h - b / 3) / 2 };
}
