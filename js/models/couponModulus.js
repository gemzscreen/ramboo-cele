// Modulus of elasticity from one reading in the elastic range.
//   d  coupon diameter (mm)   P  load (kN)   G  gauge length (mm)   u  extension (0.001 mm)
// Pure function. Result in GPa.
export function couponModulus({ d, P, G, u }) {
  if (![d, P, G, u].every((x) => Number.isFinite(x) && x > 0)) throw new RangeError('invalid input');
  const area = (Math.PI / 4) * d * d; const stress = (P * 1000) / area; const strain = u / 1000 / G;
  return { area, stress, strain, E: stress / strain / 1000 };
}
