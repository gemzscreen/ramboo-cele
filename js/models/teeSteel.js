// Tension steel that a T-beam needs for a moment beyond what the flange alone can carry. Grade 420.
//   Mu  factored moment, kN.m;  bf, hf  flange, bw  web, d  effective depth, mm;  fc  MPa
// Pure function. Mf, design moment with the block just as deep as the flange, kN.m;  Cf, overhangs, kN;  a, mm;  As, mm^2.
export function teeSteel({ Mu, bf, hf, bw, d, fc }) {
  if (!([Mu, bf, hf, bw, d, fc].every((x) => Number.isFinite(x) && x > 0) && bf > bw && hf < d)) throw new RangeError('inputs out of range');
  const q = 0.85 * fc; const Mf = (0.9 * q * bf * hf * (d - hf / 2)) / 1e6; if (Mu <= Mf) throw new RangeError('the block stays in the flange'); const Cf = q * (bf - bw) * hf; const Mw = (Mu * 1e6) / 0.9 - Cf * (d - hf / 2); const a = d - Math.sqrt(d * d - (2 * Mw) / (q * bw)); const b1 = Math.max(0.65, Math.min(0.85, 0.85 - (0.05 * (fc - 28)) / 7)); if (!(a / b1 <= 0.375 * d)) throw new RangeError('not tension controlled'); return { Mf, Cf: Cf / 1000, Mw: Mw / 1e6, a, c: a / b1, As: (Cf + q * bw * a) / 420 };
}
