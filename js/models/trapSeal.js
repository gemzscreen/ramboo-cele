// Water seal of a trap with equal legs under a pressure in the drain, after some days without use.
//   s  suction in the drain (negative: push from the drain), mm of water;  H  depth of the seal, mm;  days  without use;  rate  water lost by drying, mm a day
//   Water that rises to the weir on the drain side runs off. The state is the one at rest under a steady pressure.
// Pure function. a  level lost by drying;  xf, xo  levels on the fixture and drain sides from the weir, mm;  open  gas can pass;  left  seal when the pressure is gone;  suck, push  pressures the trap can take;  dry  days until it is empty.
export function trapSeal({ s, H, days, rate = 1 }) {
  if (!([s, H, days, rate].every(Number.isFinite) && H > 0 && days >= 0 && rate > 0)) throw new RangeError('inputs out of range');
  const a = Math.min(H, days * rate); const push = 2 * (H - a); const suck = a >= H / 2 ? push : H; const open = a >= H || s >= suck || -s >= push;
  const u = Math.min(suck, Math.max(-push, s)); const xo = Math.min(0, -a + u / 2); const xf = xo - u;
  return { a, xf, xo, open, left: a >= H || s >= suck ? 0 : H + (xf + xo) / 2, suck, push, dry: H / rate };
}
