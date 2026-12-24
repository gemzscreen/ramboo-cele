// Two soils blended for a base course.
//   a4, a200  percent of soil A passing the No. 4 and No. 200 sieves;  b4, b200  the same for soil B;  t  wanted percent passing the No. 200;  M  dry blend, tonnes
// Pure function. x, share of A, %;  p4, percent of the blend passing the No. 4;  mB, dry mass of B, tonnes.
export function soilBlend({ a4, a200, b4, b200, t, M }) {
  if (!([a4, a200, b4, b200, t, M].every((x) => Number.isFinite(x) && x > 0) && b200 < t && t < a200 && a4 <= 100 && b4 <= 100)) throw new RangeError('inputs out of range');
  const s = (t - b200) / (a200 - b200); return { x: 100 * s, p4: s * a4 + (1 - s) * b4, mB: (1 - s) * M };
}
