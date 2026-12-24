// Work of a winch that winds up part of a heavy hanging chain with a block at its end.
//   L  chain that hangs at the start, h  part wound up, m;  w  chain, kg/m;  m  block, kg
// Pure function. W, work, kJ.
export function chainWinch({ L, w, m, h }) {
  if (!([L, w, m, h].every((x) => Number.isFinite(x) && x > 0) && h <= L)) throw new RangeError('inputs out of range');
  return { W: (9.81 * (m * h + w * (L * h - (h * h) / 2))) / 1000 };
}
