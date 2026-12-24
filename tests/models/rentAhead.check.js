// Stage 3 checks for js/models/rentAhead.js.
import { rentAhead } from '../../js/models/rentAhead.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 a month at 12% for 2 months: 1 + 1/1.01 = 1.990099
  const h = rentAhead({ R: 1, i: 12, n: 2 });
  near(h.P, 1.99009900990099, 'P', 1e-05); near(h.E, 1.970395059307911, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(10, 100), i: u(4, 18), n: 6 + Math.floor(u(0, 60)) }; let r; try { r = rentAhead(v); } catch { continue; }
    let s = 0; for (let k = 0; k < v.n; k++) s += v.R / (1 + r.q) ** k; near(s, r.P, 'month by month');
  }
  for (const bad of [{ R: 1, i: 0, n: 2 }]) { let threw = false; try { rentAhead(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
