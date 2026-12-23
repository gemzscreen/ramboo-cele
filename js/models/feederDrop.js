// Two-wire copper feeder to a resistive load of known current.
//   V  supply, volts;  I  A;  L  one-way length, m;  A  wire, mm^2;  rho  10^-8 ohm.m
// Pure function. R, both wires, ohm;  dV, V;  Vl, at the load, V;  P, heat in the wires, W.
export function feederDrop({ V, I, L, A, rho }) {
  if (!([V, I, L, A, rho].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const R = (2 * L * rho) / (100 * A); return { R, dV: I * R, Vl: V - I * R, P: I * I * R };
}
