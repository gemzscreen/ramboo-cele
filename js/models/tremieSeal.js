// Concrete seal at the bottom of a cofferdam that will be pumped dry.
//   B, L  plan, t  thickness of the seal, h  outside water above the bottom of the seal, m;  f  bond between seal and sheet piles, kPa;  concrete 23.5, water 9.81 kN/m^3
// Pure function. U, uplift, W, weight, F, bond, kN;  n, safety against uplift;  t1, thickness whose weight alone equals the uplift, m.
export function tremieSeal({ B, L, t, h, f }) {
  if (!([B, L, t, h, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const A = B * L; const U = 9.81 * h * A; const W = 23.5 * t * A; const F = 2 * (B + L) * t * f; return { A, U, W, F, n: (W + F) / U, t1: (9.81 * h) / 23.5 };
}
