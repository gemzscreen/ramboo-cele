// Level between two rods whose line of sight is not quite horizontal.
//   D  between the rods, x  from rod A to the level, m;  t  rise of the line of sight, mm per m;  d  ground at B above A, m
// Pure function. a, b, readings, m (the line is 1.5 m above the mean of the two ground points at the level);  rise, a less b, m;  err, its error, mm.
export function tiltedLevel({ D, x, t, d }) {
  if (!(D > 0 && x >= 0 && x <= D && Number.isFinite(t) && Number.isFinite(d))) throw new RangeError('inputs out of range');
  const a = 1.5 + d / 2 + (t * x) / 1000; const b = 1.5 - d / 2 + (t * (D - x)) / 1000; return { a, b, rise: a - b, err: t * (2 * x - D) };
}
