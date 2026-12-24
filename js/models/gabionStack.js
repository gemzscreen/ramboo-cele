// Wall of 1 m high layers of gabions with a straight back; each layer is 0.5 m narrower than the one below, but at least 1 m wide. Level dry sand behind it (Rankine).
//   n  layers;  b  width of the lowest layer, m;  p  voids between the stones, %;  gs  solid stone, g  sand, kN/m^3;  q  friction angle of the sand, degrees;  u  friction factor under the wall
// Pure function. w, widths, m;  W, weight for 1 m of wall, Pa, push of the sand, kN;  Fs, safety against sliding, Fo, against overturning;  x, place of the resultant from the toe, m;  qt, pressure at the toe, qh, at the heel, kPa.
export function gabionStack({ n, b, p, gs, g, q, u }) {
  if (!([n, b, p, gs, g, q, u].every((x) => Number.isFinite(x) && x > 0) && Number.isInteger(n) && b >= 1 && p < 100 && q < 60)) throw new RangeError('inputs out of range');
  const gg = gs * (1 - p / 100); const w = [...Array(n)].map((_, i) => Math.max(1, b - 0.5 * i)); const W = gg * w.reduce((a, y) => a + y, 0); const Mr = gg * w.reduce((a, y) => a + y * (b - y / 2), 0); const Ka = Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const Pa = (Ka * g * n * n) / 2;
  const x = (Mr - (Pa * n) / 3) / W; const e = b / 2 - x; const c = x <= 0 ? 0 : e > b / 6 ? 3 * x : b; const qt = x <= 0 ? Infinity : e > b / 6 ? (2 * W) / (3 * x) : (W / b) * (1 + (6 * e) / b);
  return { gg, w, W, Mr, Ka, Pa, Fs: (u * W) / Pa, Fo: (3 * Mr) / (Pa * n), x, e, c, qt, qh: x > 0 && e <= b / 6 ? (W / b) * (1 - (6 * e) / b) : 0 };
}
