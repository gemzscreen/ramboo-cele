// Upright sluice gate in a level rectangular channel, free flow below it, no loss of energy.
//   y1  depth above the gate, m;  y2  depth at the narrowest part of the jet, m;  b  width, m
// Pure function. Q, flow, m^3/s;  V1, V2, m/s;  F, push of the water on the gate, kN;  Fr2;  y3, depth after a jump, m.
export function sluiceGate({ y1, y2, b }) {
  if (!([y1, y2, b].every((x) => Number.isFinite(x) && x > 0) && y1 > y2)) throw new RangeError('inputs out of range');
  const q = y1 * y2 * Math.sqrt(19.62 / (y1 + y2)); const V1 = q / y1; const V2 = q / y2; const F = b * (4.905 * (y1 * y1 - y2 * y2) - q * (V2 - V1)); const Fr2 = V2 / Math.sqrt(9.81 * y2); return { q, Q: q * b, V1, V2, F, Fr2, y3: (y2 / 2) * (Math.sqrt(1 + 8 * Fr2 * Fr2) - 1) };
}
