// Bracket on two equal upright welds with a load beside them, elastic method, welds as lines.
//   Lw  length of each weld, mm;  b  between the welds, mm;  e  load from the middle of the group, mm;  P  kN
// Pure function. fd, direct shear, N/mm;  Ip, polar moment of the lines, 10^6 mm^3;  fx, fy, from the moment at a corner, N/mm;  f, largest resultant, N/mm;  leg, E70 weld leg for it by LRFD, mm.
export function bracketWelds({ Lw, b, e, P }) {
  if (!([Lw, b, e, P].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const fd = (1000 * P) / (2 * Lw); const Ip = (Lw ** 3 / 6 + (Lw * b * b) / 2) / 1e6; const T = P * e * 1000; const fx = (T * Lw) / 2 / (1e6 * Ip); const fy = (T * b) / 2 / (1e6 * Ip); const f = Math.hypot(fx, fd + fy); return { fd, Ip, fx, fy, f, leg: f / (0.75 * 0.6 * 482 * 0.707) };
}
