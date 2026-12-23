// Fire hose with a nozzle, no losses, jet into the air.
//   D  hose, d  tip, mm;  Q  L/s
// Pure function. V, in the hose, Vj, jet, m/s;  p, pressure at the base of the nozzle, kPa;  F, pull on the coupling, N;  h, height of a jet straight up, m.
export function hoseNozzle({ D, d, Q }) {
  if (!([D, d, Q].every((x) => Number.isFinite(x) && x > 0) && d < D)) throw new RangeError('inputs out of range');
  const A = (Math.PI * D * D) / 4e6; const a = (Math.PI * d * d) / 4e6; const V = Q / 1000 / A; const Vj = Q / 1000 / a; const p = (Vj * Vj - V * V) / 2; return { V, Vj, p, F: 1000 * p * A - Q * (Vj - V), h: (Vj * Vj) / 19.62 };
}
