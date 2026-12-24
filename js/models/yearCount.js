// Average daily traffic of a year from one short count.
//   C  vehicles counted;  s  share of the day in the counted hours, w  traffic of that weekday, m  of that month, both as a share of the average, %
// Pure function. D, traffic of the counted day;  A, average day of the year.
export function yearCount({ C, s, w, m }) {
  if (!([C, s, w, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const D = (100 * C) / s; return { D, A: (D * 1e4) / (w * m) };
}
