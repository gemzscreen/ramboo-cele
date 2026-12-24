// Empty concrete tank in the ground, water table at the ground, roof level with the ground. Its base slab sticks out on every side and carries soil.
//   B, L  outside of the tank, H  depth from the ground to the bottom of the base, t  base, p  how far it sticks out, m;  g  saturated soil, kN/m^3;  W  weight of the tank, kN
// Pure function. U, buoyancy, S, weight of the soil on the base under water, kN;  F, safety against floating.
export function sunkenTank({ B, L, H, t, p, g, W }) {
  if (!([B, L, H, t, p, g, W].every((x) => Number.isFinite(x) && x > 0) && t < H && g > 9.81)) throw new RangeError('inputs out of range');
  const a = B * L; const b = (B + 2 * p) * (L + 2 * p); const vol = a * (H - t) + b * t; const U = 9.81 * vol; const Vs = (b - a) * (H - t); const S = (g - 9.81) * Vs; return { a, b, vol, U, Vs, S, F: (W + S) / U };
}
