// Settlement of a clay layer that carried more in the past, loaded beyond that pressure.
//   H  thickness, m;  e0  void ratio;  s0  effective stress at the middle, kPa;  pc  preconsolidation pressure, kPa;  dq  added stress, kPa;  Cc, Cr  compression and recompression index
// Pure function. OCR;  de1, de2  change of the void ratio before and after pc;  S, mm;  e, void ratio at the end.
export function preloadedClay({ H, e0, s0, pc, dq, Cc, Cr }) {
  if (!([H, e0, s0, pc, dq, Cc, Cr].every((x) => Number.isFinite(x) && x > 0) && pc > s0 && s0 + dq > pc && Cc > Cr)) throw new RangeError('inputs out of range');
  const de1 = Cr * Math.log10(pc / s0); const de2 = Cc * Math.log10((s0 + dq) / pc); return { OCR: pc / s0, de1, de2, S: (1000 * H * (de1 + de2)) / (1 + e0), e: e0 - de1 - de2 };
}
