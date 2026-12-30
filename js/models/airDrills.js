// Compressor for rock drills.
//   n  drills;  q  air for one drill, m^3/min;  s  drills that work at the same time, l  output lost through leaks, percent
// Pure function. A, air for the drills, C, output of the compressor, m^3/min.
export function airDrills({ n, q, s, l }) {
  if (!([n, q, s, l].every((x) => Number.isFinite(x) && x > 0) && s <= 100 && l < 100)) throw new RangeError('inputs out of range');
  const A = (n * q * s) / 100; return { A, C: (100 * A) / (100 - l) };
}
