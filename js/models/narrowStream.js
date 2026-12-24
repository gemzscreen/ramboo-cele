// Slow stream in a level rectangular channel with a narrow stretch, also when the stretch raises the water before it. No losses.
//   Q  m^3/s;  B  channel, b  narrow stretch, y  depth that the river below keeps, m
// Pure function. yc, critical depth in the narrow stretch, bm, narrowest stretch that does not raise the water, y1, depth before, y2, depth in the stretch, m;  choked;  V1, V2, m/s;  rise, m.
export function narrowStream({ Q, B, b, y }) {
  if (!([Q, B, b, y].every((x) => Number.isFinite(x) && x > 0) && b <= B && Q / (B * y) < Math.sqrt(9.81 * y))) throw new RangeError('inputs out of range');
  const slow = (E, w) => { let lo = Math.cbrt(((Q / w) ** 2) / 9.81); let hi = E; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (m + (Q / (w * m)) ** 2 / 19.62 < E) lo = m; else hi = m; } return hi; };
  const E = y + (Q / (B * y)) ** 2 / 19.62; const bm = Q / Math.sqrt(9.81 * ((2 * E) / 3) ** 3); const yc = Math.cbrt(((Q / b) ** 2) / 9.81); const choked = b < bm; const y1 = choked ? slow(1.5 * yc, B) : y; const y2 = choked ? yc : slow(E, b); return { E, bm, yc, choked, y1, y2, V1: Q / (B * y1), V2: Q / (b * y2), rise: y1 - y };
}
