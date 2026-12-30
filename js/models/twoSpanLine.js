// One wheel on a beam of constant section over two equal spans.
//   L  span, m;  P  load, kN;  x  its distance from the outer support, m
// Pure function. M, hogging moment at the middle support, Mm, its largest value for any position, kN m;  B, reaction of the middle support, U, pull at the far support, kN;  xm, position for Mm, m.
export function twoSpanLine({ L, P, x }) {
  if (!([L, P, x].every((x) => Number.isFinite(x) && x > 0) && x <= L)) throw new RangeError('inputs out of range');
  const M = (P * x * (L * L - x * x)) / (4 * L * L); return { M, xm: L / Math.sqrt(3), Mm: (P * L) / (6 * Math.sqrt(3)), B: (P * x) / L + (2 * M) / L, U: M / L };
}
