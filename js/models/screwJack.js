// Screw jack turned by a handle.
//   W  load, kN;  p  rise in one turn, mm;  a  length of the handle, mm;  n  efficiency, %
// Pure function. F, force at the end of the handle, N.
export function screwJack({ W, p, a, n }) {
  if (!([W, p, a, n].every((x) => Number.isFinite(x) && x > 0) && n <= 100)) throw new RangeError('inputs out of range');
  return { F: (100000 * W * p) / (2 * Math.PI * a * n), F0: (1000 * W * p) / (2 * Math.PI * a) };
}
