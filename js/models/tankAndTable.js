// Empty tank in the ground with a base slab that sticks out, and a water table at any depth. No friction in the soil.
//   B, L  outside, H  depth from the ground to the bottom of the base, t  base, p  how far it sticks out, m;  W  weight of the tank, kN;  g, gs  soil above and below the water table, kN/m^3;  w  water table below the ground, m
// Pure function. U, buoyancy, S, soil on the base (weighed under water below the table), hold, W + S, kN;  F, safety against floating, null when the tank is dry;  need, weight at which it just floats, kN.
export function tankAndTable({ B, L, H, t, p, W, g, gs, w }) {
  if (!([B, L, H, t, W, g, gs].every((x) => Number.isFinite(x) && x > 0) && p >= 0 && w >= 0 && t < H && gs > 9.81)) throw new RangeError('inputs out of range');
  const a = B * L; const b = (B + 2 * p) * (L + 2 * p); const wall = Math.max(H - t - w, 0); const base = Math.min(t, Math.max(H - w, 0)); const U = 9.81 * (a * wall + b * base); const S = (b - a) * ((gs - 9.81) * wall + g * (H - t - wall)); return { U, S, hold: W + S, F: U > 0 ? (W + S) / U : null, need: Math.max(U - S, 0) };
}
