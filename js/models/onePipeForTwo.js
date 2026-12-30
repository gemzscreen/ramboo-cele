// Two pipes one after the other, replaced by one pipe. Friction only, one Darcy factor.
//   L, l  lengths, h  difference of the water levels, m;  D, d  diameters, mm;  f  friction factor
// Pure function. e, length of the first diameter with the same loss as the second pipe, m;  Q, flow, L/s;  B, diameter of one pipe of the whole length with the same flow, mm.
export function onePipeForTwo({ L, D, l, d, h, f }) {
  if (!([L, D, l, d, h, f].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const e = l * (D / d) ** 5; const K = (8 * f) / (Math.PI ** 2 * 9.81); const Q = 1000 * Math.sqrt(h / (K * (L + e))) * (D / 1000) ** 2.5; return { e, Q, B: D * ((L + l) / (L + e)) ** 0.2 };
}
