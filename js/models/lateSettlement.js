// Clay that goes on settling after primary consolidation has ended (secondary compression).
//   H  layer at the start, m;  e  void ratio at the start;  S  primary settlement, mm;  C  secondary compression index, change of void ratio per tenfold time;  t  end of primary, T  later time, years
// Pure function. ep, void ratio at the end of primary;  Hp, layer then, m;  s, secondary settlement from t to T, mm;  all, mm;  ten, settlement in each tenfold of time, mm.
export function lateSettlement({ H, e, S, C, t, T }) {
  if (!([H, e, S, C, t, T].every((x) => Number.isFinite(x) && x > 0) && T > t && S < 1000 * H)) throw new RangeError('inputs out of range');
  const ep = e - ((S / 1000) * (1 + e)) / H; if (!(ep > 0)) throw new RangeError('no voids left'); const Hp = H - S / 1000; const ten = (1000 * C * Hp) / (1 + ep); const s = ten * Math.log10(T / t); return { ep, Hp, ten, s, all: S + s };
}
