// Beam that hangs on two upright slings, each at the same distance from its end.
//   L  length, a  distance of a sling from the end, m;  w  weight, kN/m
// Pure function. S, moment at a sling (tension on top), C, moment at the middle (tension at the bottom), kN m;  b, distance at which both are equal, m;  E, moment then.
export function liftPoints({ L, a, w }) {
  if (!([L, a, w].every((x) => Number.isFinite(x) && x > 0) && a < L / 4)) throw new RangeError('inputs out of range');
  const b = (L * (Math.SQRT2 - 1)) / 2; return { S: (w * a * a) / 2, C: (w * L * L) / 8 - (w * L * a) / 2, b, E: (w * b * b) / 2 };
}
