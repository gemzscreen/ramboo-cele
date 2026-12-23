// Square tiles for a rectangular floor.
//   L, W  sides of the floor, m;  side  of a tile, mm;  waste  allowance, %
// Pure function. exact number with the allowance; count rounded up to whole tiles.
export function floorTiles({ L, W, side, waste }) {
  if (![L, W, side, waste].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('inputs must be positive');
  const area = L * W; const tile = (side / 1000) ** 2; const exact = (area / tile) * (1 + waste / 100); return { area, tile, exact, count: Math.ceil(exact - 1e-9) };
}
