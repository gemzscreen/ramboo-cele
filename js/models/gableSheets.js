// Long roofing sheets for a gable roof, each in one piece from the ridge to the eave.
//   L  length of the roof, B  width of the building, e  level overhang at each eave, c  width that a sheet covers, m;  a  slope, degrees
// Pure function. s, length of a sheet, m;  x, sheets on a side before rounding, N, after;  T, total length of the sheets of both sides, m.
export function gableSheets({ L, B, e, c, a }) {
  if (!([L, B, e, c, a].every((x) => Number.isFinite(x) && x > 0) && a < 80)) throw new RangeError('inputs out of range');
  const s = (B / 2 + e) / Math.cos((a * Math.PI) / 180); const x = L / c; const N = Math.ceil(x - 1e-9); return { s, x, N, T: 2 * N * s };
}
