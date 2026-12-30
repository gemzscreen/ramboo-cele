// Stage 3 checks for js/models/buttressDam.js.
import { buttressDam } from '../../js/models/buttressDam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 45 degrees, 5 m, 0.6, 1.5: 2452.5; 3468.36; 6131.25 - 2452.5 = 3678.75
  const h = buttressDam({ H: 10, t: 45, s: 5, f: 0.6, k: 1.5 });
  near(h.X, 2452.5, 'X', 1e-05); near(h.F, 3468.358761720016, 'F', 1e-05); near(h.W, 3678.75, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 30), t: u(40, 80), s: u(3, 8), f: u(0.5, 0.8), k: u(1.2, 2) }; let r; try { r = buttressDam(v); } catch { continue; }
    near((v.f * (r.W + r.Y)) / r.X, v.k, 'safety with the weight found'); near(Math.hypot(r.X, r.Y), r.F, 'parts of the push');
  }
  for (const bad of [{ H: 10, t: 90, s: 5, f: 0.6, k: 1.5 }]) { let threw = false; try { buttressDam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
