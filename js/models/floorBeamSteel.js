// Inner span of a floor beam that continues over many columns. NSCP 2015: wl²/11 at the columns and wl²/16 at midspan (Section 406.5), least depth l/21 (Section 409.3.1), least steel (Section 409.6.1.2).
//   L  clear span, m;  s  beams apart, m;  h  whole depth, mm;  q  live load, kPa.  Beam 300 mm wide, d = h − 65, slab 125 mm, finishes 1.5 kPa, 28 MPa concrete, 420 MPa bars of 20 mm.
// Pure function. wD, wL, wu, kN/m;  Mn, Mp, kN.m;  As, top steel at the columns, mm², n, its bars (null when the beam cannot do it with tension steel alone);  low, bars at midspan, the flange left out;  top, most moment with tension steel alone, kN.m;  least, depth, mm.
import { stripSteel } from './stripSteel.js';

export function floorBeamSteel({ L, s, h, q }) {
  if (!([L, s, h, q].every((x) => Number.isFinite(x) && x > 0) && h > 125)) throw new RangeError('inputs out of range');
  const wD = 4.5 * s + 0.0072 * (h - 125); const wL = q * s; const wu = 1.2 * wD + 1.6 * wL; const Mn = (wu * L * L) / 11; const Mp = (wu * L * L) / 16; const d = h - 65; const min = (1.4 / 420) * 300 * d;
  const bars = (Mu) => { const { need, top } = stripSteel({ Mu, b: 300, d, fc: 28 }); const As = need === null ? null : Math.max(need, min); return { As, top, n: As === null ? null : Math.max(2, Math.ceil(As / (100 * Math.PI) - 1e-9)) }; };
  const up = bars(Mn); return { wD, wL, wu, Mn, Mp, d, As: up.As, n: up.n, low: bars(Mp).n, top: up.top, least: (1000 * L) / 21 };
}
