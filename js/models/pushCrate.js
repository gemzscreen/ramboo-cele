// Crate pushed level at a height above a rough floor: which comes first, sliding or tipping?
//   y  height of the push, b  width, h  height of the crate, m;  f  coefficient of friction;  W  weight, kN
// Pure function. slide, tip, pushes that start each, kN;  P, the smaller one;  tips, true when it tips first;  top, height above which it tips, m;  x, floor force from the front edge at that push, m.
export function pushCrate({ y, b, h, f, W }) {
  if (!([y, b, h, f, W].every((x) => Number.isFinite(x) && x > 0) && y <= h)) throw new RangeError('inputs out of range');
  const slide = f * W; const tip = (W * b) / (2 * y); const tips = tip < slide; const P = Math.min(slide, tip); return { slide, tip, tips, P, top: b / (2 * f), x: b / 2 - (P * y) / W };
}
