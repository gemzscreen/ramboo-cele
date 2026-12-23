// Steel bar and aluminum bar end to end between two rigid walls, with a small gap, heated. E 200 and 70 GPa; expansion 11.7 and 23 x 10^-6 per degree C.
//   Ls, La  lengths, mm;  As, Aa  areas, mm^2;  gap  mm;  dT  temperature rise, degrees C
// Pure function. close, rise that closes the gap;  F, force after the full rise, kN;  steel, alum, stresses, MPa.
export function barsWithGap({ Ls, As, La, Aa, gap, dT }) {
  if (!([Ls, As, La, Aa, gap, dT].every((x) => Number.isFinite(x) && x > 0) && dT * (11.7e-6 * Ls + 23e-6 * La) >= gap)) throw new RangeError('inputs out of range');
  const per = 11.7e-6 * Ls + 23e-6 * La; const give = Ls / (As * 200) + La / (Aa * 70); const F = (dT * per - gap) / give; return { per, close: gap / per, free: dT * per, give, F, steel: (1000 * F) / As, alum: (1000 * F) / Aa };
}
