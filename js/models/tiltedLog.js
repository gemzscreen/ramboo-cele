// Upright wooden cylinder floating in fresh water and tilted by an angle, while neither edge of an end crosses the water.
//   D  diameter, h  height, m;  s  specific gravity;  q  tilt, degrees
// Pure function. draft, BM, BG, GM, m;  most, largest tilt for these formulas, degrees;  GZ, righting arm, m (negative: it goes on tipping);  W, weight, kN;  M, righting moment, kN.m;  hmax, greatest stable height, m.
export function tiltedLog({ D, h, s, q }) {
  if (!([D, h, s].every((x) => Number.isFinite(x) && x > 0) && s < 1 && q >= 0 && q < 90)) throw new RangeError('inputs out of range');
  const draft = s * h; const BM = (D * D) / (16 * draft); const BG = (h * (1 - s)) / 2; const GM = BM - BG; const a = (q * Math.PI) / 180; const GZ = Math.sin(a) * (GM + (BM * Math.tan(a) ** 2) / 2); const W = (9.81 * s * Math.PI * D * D * h) / 4;
  return { draft, BM, BG, GM, most: (Math.atan((2 * Math.min(draft, h - draft)) / D) * 180) / Math.PI, GZ, W, M: W * GZ, hmax: D / Math.sqrt(8 * s * (1 - s)) };
}
