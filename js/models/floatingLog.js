// Solid wooden cylinder that floats upright in fresh water.
//   D  diameter, m;  h  height, m;  s  specific gravity
// Pure function, mm. draft;  BM;  BG;  GM (negative when it tips);  hmax  greatest height that stays upright.
export function floatingLog({ D, h, s }) {
  if (!([D, h, s].every((x) => Number.isFinite(x) && x > 0) && s < 1)) throw new RangeError('inputs out of range');
  const BM = (1000 * D * D) / (16 * s * h); const BG = (1000 * h * (1 - s)) / 2; return { draft: 1000 * s * h, BM, BG, GM: BM - BG, hmax: (1000 * D) / Math.sqrt(8 * s * (1 - s)) };
}
