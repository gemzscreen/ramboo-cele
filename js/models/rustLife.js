// Years until corrosion on two faces brings a steel sheet to the thickness that strength needs; a coating delays the start.
//   t  sheet, tm  least thickness, mm;  a, b  loss on the water side and the soil side, mm per year;  n  years that the coating lasts on the water side
// Pure function. y, years.
export function rustLife({ t, tm, a, b, n }) {
  if (!([t, tm, a, b, n].every((x) => Number.isFinite(x) && x > 0) && tm < t && t - tm > b * n)) throw new RangeError('inputs out of range');
  return { y: n + (t - tm - b * n) / (a + b), y0: (t - tm) / (a + b) };
}
