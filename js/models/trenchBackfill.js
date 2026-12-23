// Trench with a pipe: soil to put back and loose soil left over.
//   L  length, m;  b, h  width and depth, m;  t  sand bed, m;  D  outside of the pipe, m;  s  swell, percent;  k  shrinkage when compacted, percent of the volume in place
// Pure function. dig, in place;  fill, compacted;  need, in place, for the fill;  left, loose, m^3, negative when soil must be bought.
export function trenchBackfill({ L, b, h, t, D, s, k }) {
  if (!([L, b, h, D].every((x) => Number.isFinite(x) && x > 0) && t >= 0 && s >= 0 && k >= 0 && k < 100 && t + D < h && D < b)) throw new RangeError('inputs out of range');
  const dig = L * b * h; const fill = L * (b * (h - t) - (Math.PI * D * D) / 4); const need = fill / (1 - k / 100); return { dig, fill, need, left: (dig - need) * (1 + s / 100) };
}
