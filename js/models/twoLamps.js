// Darkest point on the line between two lamps, with light I/x^2 from each.
//   I1, I2  strengths, cd;  d  distance between them, m
// Pure function. x, distance of the darkest point from lamp 1, m;  E, light there, lx.
export function twoLamps({ I1, I2, d }) {
  if (!([I1, I2, d].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const a = Math.cbrt(I1); const b = Math.cbrt(I2); const x = (d * a) / (a + b); return { a, b, x, E: I1 / x ** 2 + I2 / (d - x) ** 2 };
}
