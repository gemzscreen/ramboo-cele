// Normal depth of a rectangular channel by turns: y = (Q n/(b sqrt S))^(3/5) ((b + 2y)/b)^(2/5), from y = 0 in the bracket.
//   Q  m^3/s;  n  roughness;  b  width, m;  S  slope, m per 1000 m
// Pure function. y1, y2, first and second value, y, the true depth, m.
export function depthByTurns({ Q, n, b, S }) {
  if (!([Q, n, b, S].every((x) => Number.isFinite(x) && x > 0))) throw new RangeError('inputs out of range');
  const y1 = ((Q * n) / (b * Math.sqrt(S / 1000))) ** 0.6; const f = (y) => y1 * ((b + 2 * y) / b) ** 0.4; const y2 = f(y1); let y = y2; for (let i = 0; i < 200; i++) y = f(y); return { y1, y2, y };
}
