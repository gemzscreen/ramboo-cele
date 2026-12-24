// Stage 3 checks for js/models/saltWell.js.
import { saltWell } from '../../js/models/saltWell.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.5 m and 1025: 40 x 1.5 = 60; 0.6 m down: 36; 1.5 - 30/40 = 0.75
  const h = saltWell({ h: 1.5, rs: 1025, s: 0.6, b: 20, c: 10 });
  near(h.z, 60, 'z', 1e-05); near(h.zw, 36, 'zw', 1e-05); near(h.sm, 0.75, 'sm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(0.8, 3), rs: u(1018, 1030), s: u(0.1, 0.7), b: u(5, 15), c: u(3, 8) }; let r; try { r = saltWell(v); } catch { continue; }
    near(1000 * (v.h + r.z), v.rs * r.z, 'same pressure at the salt water'); near(r.k * (v.h - r.sm), v.b + v.c, 'clearance');
  }
  for (const bad of [{ h: 1.5, rs: 1025, s: 1.6, b: 20, c: 10 }]) { let threw = false; try { saltWell(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
