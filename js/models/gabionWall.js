// Wall of three layers of gabions, each 1 m high, with a straight back and steps of 0.5 m in front. Level dry sand behind it (Rankine).
//   b  width of the lowest layer, m;  n  voids between the stones, %;  gs  solid stone, g  sand, kN/m^3;  q  friction angle of the sand, degrees;  u  friction factor under the wall
// Pure function. W, weight for 1 m of wall, Pa, push of the sand, kN;  Fs, safety against sliding, Fo, against overturning.
export function gabionWall({ b, n, gs, g, q, u }) {
  if (!([b, n, gs, g, q, u].every((x) => Number.isFinite(x) && x > 0) && b > 1 && n < 100 && q < 60)) throw new RangeError('inputs out of range');
  const gg = gs * (1 - n / 100); const w = [b, b - 0.5, b - 1]; const W = gg * (w[0] + w[1] + w[2]); const Mr = gg * w.reduce((a, x) => a + x * (b - x / 2), 0); const Ka = Math.tan(((45 - q / 2) * Math.PI) / 180) ** 2; const Pa = 4.5 * Ka * g; return { gg, W, Mr, Ka, Pa, Fs: (u * W) / Pa, Fo: Mr / Pa };
}
