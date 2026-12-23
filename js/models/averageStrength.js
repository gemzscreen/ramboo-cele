// Required average strength of concrete, ACI 301, for f'c up to 35 MPa.
//   fc  specified strength   s  standard deviation (MPa)
// Pure function.
export function averageStrength({ fc, s }) {
  if (![fc, s].every((x) => Number.isFinite(x) && x > 0) || fc > 35) throw new RangeError('invalid input');
  const a = fc + 1.34 * s; const b = fc + 2.33 * s - 3.5;
  return { a, b, fcr: Math.max(a, b) };
}
