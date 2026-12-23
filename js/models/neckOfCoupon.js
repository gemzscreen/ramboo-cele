// Tension coupon: area lost at the neck.
//   d0, d1  first diameter and diameter at the break, mm;  P  force at the break, kN
// Pure function. loss, percent of the area;  f, stress on the neck, MPa.
export function neckOfCoupon({ d0, d1, P }) {
  if (!([d0, d1, P].every((x) => Number.isFinite(x) && x > 0) && d1 < d0)) throw new RangeError('inputs out of range');
  return { loss: 100 * (1 - (d1 / d0) ** 2), f: (4000 * P) / (Math.PI * d1 * d1) };
}
