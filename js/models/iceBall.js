// Ball of ice that melts at a rate in proportion to its surface: the diameter falls evenly.
//   D0  diameter at the start, D1  after t1 hours, mm;  p  part of the first volume that is left, %
// Pure function. b, fall of the diameter per hour, mm;  D, diameter with this volume, mm;  t, time for it from the start, hours.
export function iceBall({ D0, D1, t1, p }) {
  if (!([D0, D1, t1, p].every((x) => Number.isFinite(x) && x > 0) && D1 < D0 && p < 100)) throw new RangeError('inputs out of range');
  const b = (D0 - D1) / t1; const D = D0 * Math.cbrt(p / 100); return { b, D, t: (D0 - D) / b };
}
