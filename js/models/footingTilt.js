// Rigid rectangular footing on soil that acts like springs: load and moment make it settle and turn.
//   L  length in the direction of the moment, W  width, H  column height above the bottom of the footing, m;  P  kN, M  kN m;  k  subgrade modulus, MN/m^3
// Pure function. y, mean settlement, mm;  a, rotation, 10^-3 rad;  e, settlement of the lower edge, mm;  x, movement of the column top from the rotation, mm.
export function footingTilt({ L, W, P, M, k, H }) {
  if (!([L, W, P, M, k, H].every((x) => Number.isFinite(x) && x > 0) && M / P < L / 6)) throw new RangeError('inputs out of range');
  const q = P / (L * W); const I = (W * L ** 3) / 12; const y = q / k; const a = M / (k * I); return { q, I, y, a, e: y + (a * L) / 2, x: a * H };
}
