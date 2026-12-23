// Stage 3 checks for js/models/floorTiles.js.
import { floorTiles } from '../../js/models/floorTiles.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 x 4 m with 400 mm tiles and 5%: 24/0.16 = 150, times 1.05 = 157.5, so 158.
  near(floorTiles({ L: 6, W: 4, side: 400, waste: 5 }).count, 158, 'count');
  for (let i = 0; i < runs; i++) { const v = { L: u(3, 20), W: u(3, 12), side: u(200, 800), waste: u(1, 12) }; const r = floorTiles(v); const covers = (r.count * (v.side / 1000) ** 2 * 100) / (100 + v.waste); if (covers < r.area - 1e-6 || covers - r.area > r.tile) failures.push('count is not the least that is enough'); }
  for (const bad of [{ L: 6, W: 4, side: 0, waste: 5 }]) { let threw = false; try { floorTiles(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
