// Lot with an even slope along its length, made level with its own soil.
//   L, B  length and width, D  fall along the length, m;  s  compacted fill from 1 m^3 of ground
// Pure function. x, depth of the cut at the high end, m;  V, volume to dig, m^3.
export function levelledLot({ L, B, D, s }) {
  if (!([L, B, D, s].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const x = D / (1 + Math.sqrt(s)); return { x, V: (B * L * x * x) / (2 * D) };
}
