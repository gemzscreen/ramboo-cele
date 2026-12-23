// Brinell test with a 10 mm ball.
//   P  load (kgf)   d  diameter of the dent (mm)
// Pure function. Fu = 3.45 HB is the usual approximation for steel, in MPa.
export function brinellSteel({ P, d }) {
  if (![P, d].every((x) => Number.isFinite(x) && x > 0) || d >= 10) throw new RangeError('invalid input');
  const h = (10 - Math.sqrt(100 - d * d)) / 2; const area = Math.PI * 10 * h; const HB = P / area;
  return { h, area, HB, Fu: 3.45 * HB };
}
