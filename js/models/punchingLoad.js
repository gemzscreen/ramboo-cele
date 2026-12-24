// Square footing with a square column at its center: largest factored column load by two-way shear, 0.75(0.33) sqrt(fc') bo d (NSCP 2015).
//   B  side, m;  c  column, d  effective depth, mm;  fc  MPa
// Pure function. bo, mm;  Vc, design shear strength, P, factored load of the column, kN;  q, soil pressure with it, kPa.
export function punchingLoad({ B, c, d, fc }) {
  if (!([B, c, d, fc].every((x) => Number.isFinite(x) && x > 0) && (c + d) / 1000 < B)) throw new RangeError('inputs out of range');
  const bo = 4 * (c + d); const Vc = (0.75 * 0.33 * Math.sqrt(fc) * bo * d) / 1000; const share = ((c + d) / 1000 / B) ** 2; const P = Vc / (1 - share); return { bo, Vc, share, P, q: P / (B * B) };
}
