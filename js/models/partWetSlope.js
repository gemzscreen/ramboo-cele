// Long slope of soil over rock, with water flowing along the slope in its lower part.
//   b  slope, degrees;  H  vertical thickness of the soil, m;  hw  vertical height of the water table above the rock, m;  g, gs  unit weights above and below it, kN/m^3;  c, kPa, f, degrees  effective strength on the rock
// Pure function. S, vertical load per square meter of ground plan, kPa;  t, shear stress, u, pore pressure, s, effective normal stress on the rock, kPa;  FS;  dry, FS with no water in the slope.
export function partWetSlope({ b, H, hw, g, gs, c, f }) {
  if (!([b, H, g, gs, f].every((x) => Number.isFinite(x) && x > 0) && b < 60 && f < 60 && hw >= 0 && hw <= H && c >= 0)) throw new RangeError('inputs out of range');
  const q = (b * Math.PI) / 180; const T = Math.tan((f * Math.PI) / 180); const C = Math.cos(q); const S = g * (H - hw) + gs * hw; const t = S * Math.sin(q) * C; const u = 9.81 * hw * C * C; const s = S * C * C - u;
  return { S, t, u, s, FS: (c + s * T) / t, dry: (c + g * H * C * C * T) / (g * H * Math.sin(q) * C) };
}
