// River in flood: rectangular main channel and a flat flood plain on one side, Manning formula for each part.
//   b1, b2  widths, y  depth in the main channel, h  height of the bank, m;  S  fall in m per km;  n1, n2  roughness
// Pure function. Q1, Q2, discharges, m^3/s;  V, mean velocity of the whole river, m/s. The line of water between the parts is not counted as wetted.
export function floodPlain({ b1, b2, y, h, S, n1, n2 }) {
  if (!([b1, b2, y, h, S, n1, n2].every((x) => Number.isFinite(x) && x > 0) && h < y)) throw new RangeError('inputs out of range');
  const y2 = y - h; const A1 = b1 * y; const A2 = b2 * y2; const P1 = b1 + y + h; const P2 = b2 + y2; const f = (A, P, n) => (A / n) * (A / P) ** (2 / 3) * Math.sqrt(S / 1000); const Q1 = f(A1, P1, n1); const Q2 = f(A2, P2, n2); return { y2, A1, A2, P1, P2, Q1, Q2, V: (Q1 + Q2) / (A1 + A2) };
}
