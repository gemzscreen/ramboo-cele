// Square concrete block (24 kN/m^3) on the ground that holds a guy wire at its middle.
//   T  pull of the wire, kN;  o  its angle from the horizontal, degrees;  a  side, h  thickness of the block, m;  u  friction factor
// Pure function. W, weight of the block, kN;  U, safety against lifting;  S, safety against sliding;  b, side for a safety of 1.5 against sliding, m.
export function guyBlock({ T, o, a, h, u }) {
  if (!([T, o, a, h, u].every((x) => Number.isFinite(x) && x > 0) && o < 90 && 24 * a * a * h > T)) throw new RangeError('inputs out of range');
  const z = T * Math.sin((o * Math.PI) / 180); const x = T * Math.cos((o * Math.PI) / 180); const W = 24 * a * a * h; return { W, U: W / z, S: (u * (W - z)) / x, b: Math.sqrt(((1.5 * x) / u + z) / (24 * h)) };
}
