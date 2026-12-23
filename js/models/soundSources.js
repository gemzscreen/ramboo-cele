// Level of sound from several equal machines at a larger distance, in the open.
//   L1  level of one machine at r1, dB;  r1, r2  distances, m;  n  machines side by side
// Pure function. fall, dB;  gain, dB;  L, dB.
export function soundSources({ L1, r1, r2, n }) {
  if (!([L1, r1, r2, n].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const fall = 20 * Math.log10(r2 / r1); const gain = 10 * Math.log10(n); return { fall, gain, L: L1 - fall + gain };
}
