// Machines that break down and are repaired, in the long run (two states).
//   n  machines;  p  chance that a working one breaks down in a day, q  that a broken one is repaired in a day, %
// Pure function. s, share that works;  w, mean number that works.
export function machinesUp({ n, p, q }) {
  if (!([n, p, q].every((x) => Number.isFinite(x) && x > 0) && p <= 100 && q <= 100)) throw new RangeError('inputs out of range');
  const s = q / (p + q); return { s, w: n * s };
}
