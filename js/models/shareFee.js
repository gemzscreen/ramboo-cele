// Contract with a shared saving or overrun (cost plus incentive fee). Million pesos.
//   T  target cost, f  target fee, C  actual cost;  s  share of the contractor, %
// Pure function. fee, fee paid, P, total paid by the owner, p, fee as % of the actual cost.
export function shareFee({ T, f, C, s }) {
  if (!([T, f, C, s].every((x) => Number.isFinite(x) && x > 0) && s < 100)) throw new RangeError('inputs out of range');
  const fee = f + ((T - C) * s) / 100; return { d: T - C, fee, P: C + fee, p: (100 * fee) / C };
}
