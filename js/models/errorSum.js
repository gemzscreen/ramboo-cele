// Largest relative error of a sag wL^4/(384 E I / 5) with I = bh^3/12, from small errors in L, b and h (differentials).
//   eL, eb, eh  errors, %
// Pure function. e, largest error if all work the same way, %;  rs, square root of the squares, %.
export function errorSum({ eL, eb, eh }) {
  if (!([eL, eb, eh].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  return { e: 4 * eL + eb + 3 * eh, rs: Math.hypot(4 * eL, eb, 3 * eh) };
}
