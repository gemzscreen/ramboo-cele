// One-way floor slab over many equal beams, inner span, for a strip 1 m wide. NSCP 2015: moments wl²/11 over the beams and wl²/16 at midspan (Section 406.5), least thickness l/28 (Section 407.3.1), least steel 0.0018bh (Section 424.4.3), bars not over 300 mm apart (Section 424.3.2).
//   s  clear span between the beams, m;  h  thickness, mm;  q  live load, kPa.  Finishes and ceiling 1.5 kPa, concrete 24 kN/m³ and 21 MPa, 12 mm bars of 420 MPa, cover 20 mm.
// Pure function. wu, kPa;  Mn, Mp, moments over the beams and at midspan, kN.m;  As, steel over the beams, gap, its bars apart, mm (null when the slab is too thin);  gapMid, at midspan;  least, thickness, mm.
import { stripSteel } from './stripSteel.js';

export function floorStrip({ s, h, q }) {
  if (!([s, h, q].every((x) => Number.isFinite(x) && x > 0) && h > 40)) throw new RangeError('inputs out of range');
  const wu = 1.2 * (0.024 * h + 1.5) + 1.6 * q; const Mn = (wu * s * s) / 11; const Mp = (wu * s * s) / 16; const d = h - 26; const wide = Math.min(3 * h, 300);
  const bars = (Mu) => { const { need } = stripSteel({ Mu, b: 1000, d, fc: 21 }); if (need === null) return [null, null]; const As = Math.max(need, 1.8 * h); return [As, Math.min(wide, (1000 * 36 * Math.PI) / As)]; };
  const [As, gap] = bars(Mn); return { wu, Mn, Mp, d, As, gap, gapMid: bars(Mp)[1], least: (1000 * s) / 28 };
}
