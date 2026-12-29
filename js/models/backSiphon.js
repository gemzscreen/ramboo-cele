// Hose that hangs in a pail, joined to a main whose pressure can fail.
//   p  gauge pressure in the main, kPa;  h  faucet above the main, m;  b  1 with a vacuum breaker at the faucet, 0 without
//   The water in the pail stands 0.5 m below the faucet. Pipe and hose are 19 mm and h + 5 m long, with f = 0.03.
// Pure function. H  head toward the pail, m (negative: back to the main);  Q  flow into the pail, L/min (negative: out of it);  V  m/s;  hold  pressure of the main at which the flow stops, kPa;  air  the breaker is open.
export function backSiphon({ p, h, b }) {
  if (!([p, h, b].every(Number.isFinite) && p > -98 && h >= 0.5)) throw new RangeError('inputs out of range');
  const hold = 9.81 * (h - 0.5); const H = (p - hold) / 9.81; const air = Boolean(b) && H < 0; const V = air ? 0 : (Math.sign(H) * Math.sqrt((19.62 * Math.abs(H)) / (1 + (0.03 * (h + 5)) / 0.019)));
  return { H, V, Q: V * ((Math.PI * 0.019 ** 2) / 4) * 60000, hold, air };
}
