// Slow deep flow in a level rectangular channel that passes a narrower stretch without losses.
//   Q  m^3/s;  B  channel, b  passage, y  depth in the channel, m
// Pure function. E, specific energy, m;  bm, narrowest passage that does not raise the water before it, y2, depth in the passage, m.
export function narrowPassage({ Q, B, b, y }) {
  if (!([Q, B, b, y].every((x) => Number.isFinite(x) && x > 0) && b < B && Q / (B * y) < Math.sqrt(9.81 * y))) throw new RangeError('inputs out of range');
  const E = y + (Q / (B * y)) ** 2 / 19.62; const bm = Q / Math.sqrt(9.81 * ((2 * E) / 3) ** 3); if (b < bm) throw new RangeError('the passage chokes the flow'); let lo = (2 * E) / 3; let hi = E; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (m + (Q / (b * m)) ** 2 / 19.62 < E) lo = m; else hi = m; } return { V: Q / (B * y), E, bm, y2: hi };
}
