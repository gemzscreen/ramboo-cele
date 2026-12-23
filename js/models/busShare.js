// Binary logit model of mode choice: utility = -0.05(minutes) - 0.02(pesos).
//   tb, cb  bus time and fare;  tc, cc  car time and cost
// Pure function. Ub, Uc;  bus, percent of travellers on the bus.
export function busShare({ tb, cb, tc, cc }) {
  if (!([tb, cb, tc, cc].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const Ub = -0.05 * tb - 0.02 * cb; const Uc = -0.05 * tc - 0.02 * cc; return { Ub, Uc, bus: 100 / (1 + Math.exp(Uc - Ub)) };
}
