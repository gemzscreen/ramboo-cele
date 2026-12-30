// Movable uniform load, shorter than the span, on a simple beam: largest moment at a section.
//   L  span, a  section from the left support, s  length of the load, m;  w  load, kN/m
// Pure function. y, ordinate of the influence line at the section, m;  o, start of the load from the left support, m;  M, moment, kN m.
export function trainMoment({ L, a, s, w }) {
  if (!([L, a, s, w].every((x) => Number.isFinite(x) && x > 0) && a < L && s <= L)) throw new RangeError('inputs out of range');
  const y = (a * (L - a)) / L; const l = (a * s) / L; return { y, l, o: a - l, M: w * s * y * (1 - s / (2 * L)) };
}
