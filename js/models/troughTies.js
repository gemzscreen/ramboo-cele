// V-shaped trough, hinged along its bottom edge and held together by level ties.
//   h  water depth, H  height of the ties, m;  a  slope of the sides, degrees;  s  spacing of the ties, m;  N  strength of a tie, kN
// Pure function. F, push on one side, kN per metre;  t, pull in the ties per metre, kN;  T, pull in one tie, kN;  S, largest spacing, m.
export function troughTies({ h, H, a, s, N }) {
  if (!([h, H, a, s, N].every((x) => Number.isFinite(x) && x > 0) && h <= H && a < 90)) throw new RangeError('inputs out of range');
  const k = Math.sin((a * Math.PI) / 180); const F = (9.81 * h * h) / (2 * k); const l = h / k; const t = (F * l) / (3 * H); return { k, l, F, t, T: t * s, S: N / t };
}
