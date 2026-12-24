// Long even slope without water: soil of depth H above a layer parallel to the surface, shaken level by k times its weight.
//   b  slope, q  friction angle, degrees;  c  kPa;  g  kN/m^3;  H  upright depth, m;  k  part of gravity
// Pure function. F0, safety without shaking, F, with it;  ky, shaking that starts a slide.
export function shakenSlope({ b, q, c, g, H, k }) {
  if (!([b, q, c, g, H, k].every((x) => Number.isFinite(x) && x > 0) && b < 60 && q < 60)) throw new RangeError('inputs out of range');
  const B = (b * Math.PI) / 180; const [C, S] = [Math.cos(B), Math.sin(B)]; const t = Math.tan((q * Math.PI) / 180); const j = c / (g * H * C); const at = (x) => (j + (C - x * S) * t) / (S + x * C); const ky = (j + C * t - S) / (C + S * t); return { F0: at(0), F: at(k), ky };
}
