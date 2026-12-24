// Width of a sidewalk for a peak of people on foot.
//   n  people in the busiest 15 minutes;  p  largest flow for the wanted comfort, people per minute and metre;  a, b  widths that nobody uses at the two edges, m
// Pure function. q, people per minute;  e, useful width, W, whole width, m.
export function walkwayWidth({ n, p, a, b }) {
  if (!([n, p, a, b].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const q = n / 15; const e = q / p; return { q, e, W: e + a + b };
}
