// Slope stake on the downhill side of a fill.
//   b  width of the road bed, m;  h  fill at the center line, m;  s  side slope, level for 1 upright;  g  fall of the ground away from the center line, percent
// Pure function. flat, distance on level ground, m;  x, distance from the center line, m;  hs, fill over the stake, m.
export function slopeStake({ b, h, s, g }) {
  if (!([b, h, s].every((x) => Number.isFinite(x) && x > 0) && g >= 0 && s * g < 100)) throw new RangeError('inputs out of range');
  const flat = b / 2 + s * h; const x = flat / (1 - (s * g) / 100); return { flat, x, hs: h + (g * x) / 100 };
}
