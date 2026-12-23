// Bisection: halvings of a bracket until it is no longer than a tolerance.
//   w  first bracket, m;  e  tolerance, mm
// Pure function. x, exact power of two;  n, halvings;  left, length of the last bracket, mm.
export function bisectSteps({ w, e }) {
  if (!([w, e].every((x) => Number.isFinite(x) && x > 0) && 1000 * w > e)) throw new RangeError('inputs out of range');
  const x = Math.log2((1000 * w) / e); const n = Math.ceil(x - 1e-9); return { x, n, left: (1000 * w) / 2 ** n };
}
