// Bracket plate on a column with two upright fillet welds 150 mm apart and a load beside them: the welds of bracketWelds.js against the strength of their own size, E70 metal (482 MPa), LRFD.
//   e  load from the middle of the welds, mm;  P  factored load, kN;  Lw  length of each weld, mm;  w  weld leg, mm
// Pure function. f, largest force on the weld, strength, N/mm;  used;  direct, turn, the two parts of f, N/mm;  need, weld leg for the load, mm;  most, load the weld can take there, kN.
import { bracketWelds } from './bracketWelds.js';

export function weldedBracket({ e, P, Lw, w }) {
  if (!(Number.isFinite(w) && w > 0)) throw new RangeError('inputs out of range');
  const r = bracketWelds({ Lw, b: 150, e, P }); const strength = 0.75 * 0.6 * 482 * 0.707 * w; return { f: r.f, strength, used: r.f / strength, direct: r.fd, turn: Math.hypot(r.fx, r.fy), fx: r.fx, fy: r.fy, need: r.leg, most: (P * strength) / r.f };
}
