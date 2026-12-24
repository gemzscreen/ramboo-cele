// Water jet in the middle of a pipe that drags slower water along; both mix to one speed. No friction at the wall.
//   D  pipe, d  jet, mm;  V1  jet, V2  water around it, m/s
// Pure function. V, speed after mixing, m/s;  dp, rise of pressure, kPa;  W, power lost in the mixing, kW.
export function jetPump({ D, d, V1, V2 }) {
  if (!([D, d, V1, V2].every((x) => Number.isFinite(x) && x > 0) && d < D && V2 < V1)) throw new RangeError('inputs out of range');
  const a = (d / D) ** 2; const A = (Math.PI * D * D) / 4e6; const V = a * V1 + (1 - a) * V2; const dp = a * V1 * V1 + (1 - a) * V2 * V2 - V * V; return { a, V, dp, W: A * ((a * V1 ** 3 + (1 - a) * V2 ** 3) / 2 - V * (dp + (V * V) / 2)), Q: A * V };
}
