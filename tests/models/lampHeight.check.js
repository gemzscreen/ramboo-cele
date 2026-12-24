// Stage 3 checks for js/models/lampHeight.js.
import { lampHeight } from '../../js/models/lampHeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m: 6/sqrt 2 = 4.242641 m; 10 000 cd: 42 426.41/54^1.5 = 106.9167 lux
  const h = lampHeight({ R: 6, I: 10000 });
  near(h.h, 4.242640687119285, 'h', 1e-05); near(h.E, 106.91671651659735, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(3, 20), I: u(1000, 50000) }; let r; try { r = lampHeight(v); } catch { continue; }
    for (const f of [0.95, 1.05]) if ((v.I * r.h * f) / (v.R ** 2 + (r.h * f) ** 2) ** 1.5 >= r.E) failures.push('no better height nearby');
  }
  for (const bad of [{ R: 0, I: 10000 }]) { let threw = false; try { lampHeight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
