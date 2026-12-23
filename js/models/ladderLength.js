// Ladder set 1 m out for every 4 m up.
//   H  height of the landing   e  height of the ladder above the landing (m)
// Pure function. len is measured along the rails.
export function ladderLength({ H, e }) {
  if (![H, e].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const top = H + e; const base = top / 4;
  return { top, base, len: Math.hypot(top, base) };
}
