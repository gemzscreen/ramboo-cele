// Floating dock that carries a ship, with its deck above the sea.
//   L, B, H  bottom hull, f  deck above the water, m;  Md  dock, Ms  ship, t;  KG  center of gravity of everything above the bottom, m. Sea water 1.025 t/m^3
// Pure function. T, draft, m;  W, mass carried by the water, w, water still in the tanks, t;  GM, metacentric height, m.
export function floatingDock({ L, B, H, f, Md, Ms, KG }) {
  if (!([L, B, H, f, Md, Ms, KG].every((x) => Number.isFinite(x) && x > 0) && f < H && 1.025 * L * B * (H - f) >= Md + Ms)) throw new RangeError('inputs out of range');
  const T = H - f; const W = 1.025 * L * B * T; return { T, W, w: W - Md - Ms, BM: (B * B) / (12 * T), KB: T / 2, GM: (B * B) / (12 * T) + T / 2 - KG };
}
