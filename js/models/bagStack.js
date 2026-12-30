// Pallets of 40 kg cement bags side by side on a floor. A pallet weighs 25 kg.
//   q  allowed floor load, kPa;  a, b  sides of the floor area that one pallet takes, m;  m  bags in a layer
// Pure function. L, load for one pallet, kN;  x, layers without rounding, N, whole layers.
export function bagStack({ q, a, b, m }) {
  if (!([q, a, b, m].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const L = q * a * b; const x = (L / 0.00981 - 25) / (40 * m); return { L, x, N: Math.floor(x + 1e-9) };
}
