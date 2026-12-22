// Reciprocal levelling between A and B.
//   a1, b1  rod readings at A and B with the level near A (m)
//   a2, b2  readings with the level near B (m)
// Pure function. Positive difference: B is lower than A.
export function reciprocalLevel({ a1, b1, a2, b2 }) {
  if (![a1, b1, a2, b2].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const d1 = b1 - a1; const d2 = b2 - a2;
  return { d1, d2, diff: (d1 + d2) / 2, error: (d1 - d2) / 2 };
}
