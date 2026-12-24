// Lamp below a calm water surface: light leaves only inside a circle.
//   h  depth of the lamp, m;  n  refractive index of the water
// Pure function. a, critical angle, degrees;  r, radius, D, diameter of the bright circle, m.
export function lampUnderWater({ h, n }) {
  if (!([h, n].every((x) => Number.isFinite(x) && x > 0) && n > 1)) throw new RangeError('inputs out of range');
  const r = h / Math.sqrt(n * n - 1); return { a: (Math.asin(1 / n) * 180) / Math.PI, r, D: 2 * r };
}
