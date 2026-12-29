// Simple steel I beam under a concrete floor that holds its top flange all along. Fy = 248 MPa, E = 200 GPa, phi = 0.90 (LRFD); a flange too wide for its thickness loses strength (flange local buckling, rolled shapes).
//   L  span, s  beams apart, m;  h  depth, tf  flange thickness, mm.  Flanges 200 mm wide, web 8 mm. Floor 3.9 kPa dead and 2.4 kPa live; steel 77 kN/m³.
// Pure function. A, mm²;  I, mm⁴;  Z, S, mm³;  own, kN/m;  wu, kN/m;  Mu, strength, kN.m;  used;  sag, under the live load, mm;  allow, L/360, mm.
export function steelFloorBeam({ L, s, h, tf }) {
  if (!([L, s, h, tf].every((x) => Number.isFinite(x) && x > 0) && h > 2 * tf)) throw new RangeError('inputs out of range');
  const b = 200; const tw = 8; const hw = h - 2 * tf; const A = 2 * b * tf + hw * tw; const I = (b * h ** 3 - (b - tw) * hw ** 3) / 12; const S = (2 * I) / h; const Z = b * tf * (h - tf) + (tw * hw * hw) / 4;
  const own = 77e-6 * A; const wu = 1.2 * (3.9 * s + own) + 1.6 * 2.4 * s; const Mu = (wu * L * L) / 8; const root = Math.sqrt(200000 / 248); const k = b / 2 / tf; const Mp = 248e-6 * Z; const My = 0.7 * 248e-6 * S; const Mn = Math.min(Mp, Mp - ((Mp - My) * (k - 0.38 * root)) / (0.62 * root));
  return { A, I, S, Z, own, wu, Mu, Mp, strength: 0.9 * Mn, used: Mu / (0.9 * Mn), sag: (5 * 2.4 * s * (1000 * L) ** 4) / (384 * 200000 * I), allow: (1000 * L) / 360 };
}
