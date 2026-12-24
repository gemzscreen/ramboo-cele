// Murray loop: place of a fault to earth in one of two equal cable cores joined at the far end.
//   L  cable, m;  P  arm next to the sound core, Q  arm next to the faulty core, ohm
// Pure function. x, distance to the fault from the testing end, m.
export function cableFault({ L, P, Q }) {
  if (!([L, P, Q].every((x) => Number.isFinite(x) && x > 0) && Q < P)) throw new RangeError('inputs out of range');
  const x = (2 * L * Q) / (P + Q); return { x, rest: 2 * L - x };
}
