// Steel for a rectangular beam under a factored moment, with bars in the pressed side when tension steel alone is not enough. fy = 420 MPa, Es = 200 GPa, phi = 0.90, neutral axis kept at 0.375d (strain 0.005). The concrete displaced by the bars is left out.
//   Mu  kN.m;  b, d  width and effective depth, mm;  fc  MPa.  Pressed bars 65 mm below the face.
// Pure function. alone, most moment without pressed bars, kN.m;  As, Ap, tension and compression steel, mm²;  fs, stress of the pressed bars, MPa (null when none are needed);  c, mm;  share, all steel over bd.
import { stripSteel } from './stripSteel.js';

export function doublyDesign({ Mu, b, d, fc }) {
  if (!([Mu, b, d, fc].every((x) => Number.isFinite(x) && x > 0) && 0.375 * d > 65)) throw new RangeError('inputs out of range');
  const one = stripSteel({ Mu, b, d, fc }); if (one.need !== null) return { alone: one.top, As: one.need, Ap: 0, fs: null, c: (one.need * 420) / (0.85 * fc * b * one.beta), share: one.need / (b * d) };
  const c = 0.375 * d; const fs = Math.min(420, (600 * (c - 65)) / c); const Ap = ((Mu - one.top) * 1e6) / (0.9 * fs * (d - 65)); const As = one.most + (Ap * fs) / 420; return { alone: one.top, As, Ap, fs, c, share: (As + Ap) / (b * d) };
}
