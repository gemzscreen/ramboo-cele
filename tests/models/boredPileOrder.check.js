// Stage 3 checks for js/models/boredPileOrder.js.
import { boredPileOrder } from '../../js/models/boredPileOrder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: pi/4 x 10 x 10 x 1.2 = 30 pi
  const h = boredPileOrder({ n: 10, D: 1000, L: 9, c: 1, w: 20 });
  near(h.V, 94.24777960769379, 'V', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { n: u(1, 80), D: u(300, 2000), L: u(5, 40), c: u(0.3, 2), w: u(2, 30) }; let r; try { r = boredPileOrder(v); } catch { continue; }
    used++;
    near(r.V / v.n / (1 + v.w / 100) - r.a * v.L, r.a * v.c, 'part broken off');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ n: 0, D: 800, L: 15, c: 1, w: 10 }]) { let threw = false; try { boredPileOrder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
