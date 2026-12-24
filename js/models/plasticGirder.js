// Beam of three plates with equal flanges, fixed at both ends: first yield, plastic moment, uniform load at collapse.
//   b, tf  flange, h, tw  web, mm;  Fy  MPa;  L  span, m
// Pure function. I, 10^6 mm^4;  S, Z, 10^3 mm^3;  My, Mp, kN m;  k, shape factor;  w, collapse load, wy, load at first yield, kN/m.
export function plasticGirder({ b, tf, h, tw, Fy, L }) {
  if (!([b, tf, h, tw, Fy, L].every((x) => Number.isFinite(x) && x > 0) && tw < b)) throw new RangeError('inputs out of range');
  const H = h + 2 * tf; const I = (b * H ** 3 - (b - tw) * h ** 3) / 12; const S = (2 * I) / H; const Z = b * tf * (h + tf) + (tw * h * h) / 4; const My = (Fy * S) / 1e6; const Mp = (Fy * Z) / 1e6; return { H, I: I / 1e6, S: S / 1000, Z: Z / 1000, My, Mp, k: Z / S, w: (16 * Mp) / (L * L), wy: (12 * My) / (L * L) };
}
