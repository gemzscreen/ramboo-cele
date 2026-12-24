// Axial strength of a solid concrete wall by the simplified formula 0.55 phi f'c Ag [1 - (k H/32h)^2], phi = 0.65, for 1 m of wall.
//   h  thickness, mm;  H  height, m;  fc  MPa;  Pu  factored load, kN per m
// Pure function. P8, strength with k = 0.8, P1, with k = 1, kN per m;  Hm, largest height for Pu with k = 0.8, m.
export function bearingWall({ h, H, fc, Pu }) {
  if (!([h, H, fc, Pu].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const P0 = 0.55 * 0.65 * fc * h; const P = (k) => P0 * (1 - ((1000 * k * H) / (32 * h)) ** 2); if (P(1) <= 0 || Pu >= P0) throw new RangeError('the wall is too slender or overloaded'); return { P0, P8: P(0.8), P1: P(1), Hm: (32 * h * Math.sqrt(1 - Pu / P0)) / 800 };
}
