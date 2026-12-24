// Rigid mat under three rows of columns.
//   P1, P2, P3  loads from left to right, kN;  a, b  between the rows, c  beyond the outer rows, B  length of the mat along the rows, m
// Pure function. x, resultant from the left edge, m;  q, largest pressure, kPa;  y, length to add at the right edge for an even pressure, m.
export function matRows({ P1, P2, P3, a, b, c, B }) {
  if (!([P1, P2, P3, a, b, c, B].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = 2 * c + a + b; const P = P1 + P2 + P3; const x = (P1 * c + P2 * (c + a) + P3 * (c + a + b)) / P; const e = x - L / 2; if (e <= 0 || e > L / 6) throw new RangeError('the right side must be the heavier one, with the whole mat pressed'); return { L, P, x, e, q0: P / (L * B), q: (P / (L * B)) * (1 + (6 * e) / L), y: 2 * e };
}
