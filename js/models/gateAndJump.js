// Sluice gate in a level channel, one meter wide, with a free jump below it. Contraction 0.61, no loss at the gate.
//   y1  depth upstream, m;  w  opening under the gate, m
// Pure function. y2, depth of the jet;  q, m^2/s;  V2, m/s;  Fr2;  F, push on the gate, kN/m;  y3, depth after the jump, m;  loss, head lost in the jump, m;  part, share of the energy of the jet that is lost, percent.
export function gateAndJump({ y1, w }) {
  if (!([y1, w].every((x) => Number.isFinite(x) && x > 0) && w <= 0.6 * y1)) throw new RangeError('inputs out of range');
  const y2 = 0.61 * w; const q = y1 * y2 * Math.sqrt(19.62 / (y1 + y2)); const V2 = q / y2; const Fr2 = V2 / Math.sqrt(9.81 * y2); const F = 4.905 * (y1 * y1 - y2 * y2) - q * (V2 - q / y1);
  const y3 = (y2 / 2) * (Math.sqrt(1 + 8 * Fr2 * Fr2) - 1); const loss = (y3 - y2) ** 3 / (4 * y2 * y3); return { y2, q, V1: q / y1, V2, Fr2, F, y3, loss, part: (100 * loss) / (y2 + (V2 * V2) / 19.62) };
}
