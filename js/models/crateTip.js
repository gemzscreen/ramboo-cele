// Crate pushed level on a rough floor: it slides or it tips.
//   W  kN;  b  width along the push, h  height, m;  f  coefficient of friction;  y  height of the push, m
// Pure function. F, push that slides it, kN;  top, highest push without tipping, m;  x, normal force from the front edge while sliding, m.
export function crateTip({ W, b, h, f, y }) {
  if (!([W, b, h, f, y].every((x) => Number.isFinite(x) && x > 0) && f * y < b / 2 && y <= h)) throw new RangeError('inputs out of range');
  return { F: f * W, top: b / (2 * f), x: b / 2 - f * y };
}
