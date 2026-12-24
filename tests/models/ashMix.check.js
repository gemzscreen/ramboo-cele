// Stage 3 checks for js/models/ashMix.js.
import { ashMix } from '../../js/models/ashMix.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 + 0.4(100) = 340; 0.5: 170
  const h = ashMix({ c: 300, f: 100, k: 0.4, r: 0.5 });
  near(h.w, 170, 'w', 1e-05); near(h.plain, 0.425, 'plain', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(240, 380), f: u(30, 120), k: u(0.2, 0.6), r: u(0.4, 0.6) }; let r; try { r = ashMix(v); } catch { continue; }
    near(r.w / v.r - v.k * v.f, v.c, 'cement');
  }
  for (const bad of [{ c: 0, f: 100, k: 0.4, r: 0.5 }]) { let threw = false; try { ashMix(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
