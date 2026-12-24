// Calendar days for outdoor work when some working days are lost to rain.
//   W  dry working days needed;  w  working days in a week;  p  lost to rain, %
// Pure function. D, calendar days;  s, scheduled working days.
export function rainyMonths({ W, w, p }) {
  if (!([W, w, p].every((x) => Number.isFinite(x) && x > 0) && w <= 7 && p < 100)) throw new RangeError('inputs out of range');
  const s = W / (1 - p / 100); return { s, D: (7 * s) / w };
}
