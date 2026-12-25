// Stage 3 checks for js/models/bouncingBall.js.
import { bouncingBall } from '../../js/models/bouncingBall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 + 2(3)(1)
  const h = bouncingBall({ H: 3, k: 50 });
  near(h.s, 9, 's', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { H: u(0.5, 10), k: u(10, 90) }; let r; try { r = bouncingBall(v); } catch { continue; }
    used++;
    { let s = v.H; let h = v.H; for (let j = 0; j < 2000; j++) { h *= v.k / 100; s += 2 * h; } near(r.s, s, 'sum of 2000 bounces', 1e-9); }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ H: 2, k: 100 }]) { let threw = false; try { bouncingBall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
