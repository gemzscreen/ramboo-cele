// Two-peg test of a level.
//   a1, b1  readings on A and B from midway, a2, b2  from close to A, m;  B is the far peg in the second set
// Pure function. d, true rise from A to B, m;  c, reading that a true level would give on B, m;  e, error of the far reading, m.
export function twoPegTest({ a1, b1, a2, b2 }) {
  if (!([a1, b1, a2, b2].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const d = a1 - b1; const c = a2 - d; return { d, c, e: b2 - c };
}
