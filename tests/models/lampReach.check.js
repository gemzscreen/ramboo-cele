// Stage 3 checks for js/models/lampReach.js.
import { lampReach } from '../../js/models/lampReach.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8000 cd at 4 m, 50 lux: cube root of 640 = 8.617739; reach sqrt(74.26542 - 16) = 7.633179 m; 500 lux below
  const h = lampReach({ I: 8000, h: 4, d: 3, E0: 50 });
  near(h.E, 256, 'E', 1e-05); near(h.E1, 500, 'E1', 1e-05); near(h.reach, 7.633178979809424, 'reach', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I: u(1000, 30000), h: u(2, 10), d: u(0.5, 14), E0: u(20, 200) }; let r; try { r = lampReach(v); } catch { continue; }
    if (r.reach > 0) near((v.I * v.h) / Math.hypot(v.h, r.reach) ** 3, v.E0, 'light at the reach'); const m = lampReach({ ...v, h: r.best }); if (m.E < r.E - 1e-9) failures.push('best height');
  }
  for (const bad of [{ I: 8000, h: 4, d: 3, E0: 0 }]) { let threw = false; try { lampReach(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
