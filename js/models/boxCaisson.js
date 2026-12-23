// Open concrete box that is towed afloat and then sunk with water ballast.
//   L, B, H  outside, m;  t  walls, s  bottom slab, m;  g  sea water, kN/m^3;  D  depth of water where it is set, m;  concrete 24 kN/m^3
// Pure function. W, kN;  d, draft, m;  need, weight of ballast that just brings it down to depth D, kN;  y, depth of the same sea water inside, m.
export function boxCaisson({ L, B, H, t, s, g, D }) {
  if (!([L, B, H, t, s, g, D].every((x) => Number.isFinite(x) && x > 0) && 2 * t < B && s < H && D <= H)) throw new RangeError('inputs out of range');
  const inside = (L - 2 * t) * (B - 2 * t); const W = 24 * (L * B * H - inside * (H - s)); const d = W / (g * L * B); const need = g * L * B * D - W; return { inside, W, d, free: H - d, need, y: need / (g * inside) };
}
