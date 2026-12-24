// Stage 3 checks for js/models/rustLife.js.
import { rustLife } from '../../js/models/rustLife.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 to 8 mm, 0.10 and 0.02, coating 10 years: 10 + 3.8/0.12 = 41.66667; without 33.33333
  const h = rustLife({ t: 12, tm: 8, a: 0.1, b: 0.02, n: 10 });
  near(h.y, 41.66666666666667, 'y', 1e-05); near(h.y0, 33.333333333333336, 'y0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(10, 16), tm: u(5, 8), a: u(0.06, 0.25), b: u(0.01, 0.04), n: u(5, 20) }; let r; try { r = rustLife(v); } catch { continue; }
    near(v.t - v.b * r.y - v.a * (r.y - v.n), v.tm, 'thickness at the end');
  }
  for (const bad of [{ t: 12, tm: 12, a: 0.1, b: 0.02, n: 10 }]) { let threw = false; try { rustLife(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
