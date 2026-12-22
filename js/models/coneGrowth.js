// Volume rate of a cone whose radius and height both grow.
//   r, h  radius and height (m)   dr, dh  their rates (m/min)
// Pure function. V = pi r^2 h / 3.
export function coneGrowth({ r, h, dr, dh }) {
  if (![r, h, dr, dh].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const fromR = (Math.PI / 3) * 2 * r * h * dr; const fromH = (Math.PI / 3) * r * r * dh;
  return { fromR, fromH, rate: fromR + fromH };
}
