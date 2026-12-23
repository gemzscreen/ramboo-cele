// Bracket on six bolts, two vertical lines of three, with a vertical load to one side. Elastic (vector) method.
//   P  load, kN;  e  from the load to the center of the bolts, mm;  g  between the two lines, mm;  p  between bolts of a line, mm
// Pure function. J, sum of squared distances, 10^3 mm^2;  fx, fy, turning parts and R, resultant on the most loaded bolt, kN.
export function eccentricBolts({ P, e, g, p }) {
  if (!([P, e, g, p].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const J = (6 * (g / 2) ** 2 + 4 * p * p) / 1000; const M = P * e; const fx = (M * p) / (1000 * J); const fy = (M * g) / (2000 * J); const direct = P / 6;
  return { J, M, direct, fx, fy, R: Math.hypot(fx, direct + fy), turn: Math.hypot(fx, fy) };
}
