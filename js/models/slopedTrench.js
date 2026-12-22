// Width of ground taken by a sloped trench.
//   b  bottom width (m)   D  depth (m)   k  horizontal run per 1 m of depth   c  clear strip on each side (m)
// Pure function.
export function slopedTrench({ b, D, k, c }) {
  if (![b, D, k, c].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const run = k * D; const top = b + 2 * run;
  return { run, top, total: top + 2 * c };
}
