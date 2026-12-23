// Standard error of estimate of a least-squares line.
//   n  pairs;  sy  sample standard deviation of y;  r  correlation coefficient
// Pure function. Syy, sum of squares about the mean;  R2;  Se, standard error with n - 2.
export function scatterOfLine({ n, sy, r }) {
  if (!([sy, r].every((x) => Number.isFinite(x) && x > 0) && n > 2 && r < 1)) throw new RangeError('inputs out of range');
  const Syy = (n - 1) * sy * sy; return { Syy, R2: r * r, Se: Math.sqrt((Syy * (1 - r * r)) / (n - 2)) };
}
