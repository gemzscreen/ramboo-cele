// Horizontal lifeline loaded at its middle.
//   L  distance of the posts, s  drop of the middle, m;  F  force at the middle, kN
// Pure function. l, length of each half, m;  T, pull in the line, kN.
export function levelLifeline({ L, s, F }) {
  if (!([L, s, F].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const l = Math.hypot(L / 2, s); return { l, T: (F * l) / (2 * s) };
}
