// Box barge in fresh water with a water tank inside that is only partly full.
//   L, B  length and width, d  draft, kg  center of gravity above the bottom, l, b  length and width of the water surface in the tank, m
// Pure function. BM, GM, metacentric height with the water frozen, GMf, with the water free to move, m.
export function looseWater({ L, B, d, kg, l, b }) {
  if (!([L, B, d, kg, l, b].every((x) => Number.isFinite(x) && x > 0) && l <= L && b <= B)) throw new RangeError('inputs out of range');
  const BM = (B * B) / (12 * d); const GM = d / 2 + BM - kg; const loss = (l * b ** 3) / 12 / (L * B * d); return { BM, GM, loss, GMf: GM - loss };
}
