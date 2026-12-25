// Stage 3 checks for js/models/bulkedSand.js.
import { bulkedSand } from '../../js/models/bulkedSand.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.25 x 56
  const h = bulkedSand({ H: 250, h: 200, V: 56 });
  near(h.W, 70, 'W', 1e-05); near(h.k, 1.25, 'k', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { H: u(200, 300), h: u(120, 200), V: u(20, 100) }; let r; try { r = bulkedSand(v); } catch { continue; }
    used++;
    near((r.W * v.h) / v.H, v.V, 'back to dry sand');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ H: 150, h: 200, V: 60 }]) { let threw = false; try { bulkedSand(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
