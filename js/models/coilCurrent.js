// Current in a coil after a battery is connected: L di/dt + Ri = E.
//   E  volts;  R  ohms;  L  henries;  t  milliseconds
// Pure function. end, final current, A;  tau, ms;  i, A.
export function coilCurrent({ E, R, L, t }) {
  if (!([E, R, L, t].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const end = E / R; const tau = (1000 * L) / R; return { end, tau, i: end * (1 - Math.exp(-t / tau)) };
}
