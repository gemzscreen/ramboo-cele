// Number of parts that must all pass a test to show a reliability with a given confidence.
//   R  reliability, C  confidence, percent
// Pure function. x, number before rounding;  n, whole number of parts.
export function zeroFailures({ R, C }) {
  if (!([R, C].every((x) => Number.isFinite(x) && x > 0) && R < 100 && C < 100)) throw new RangeError('inputs out of range');
  const x = Math.log(1 - C / 100) / Math.log(R / 100); return { x, n: Math.ceil(x - 1e-9) };
}
