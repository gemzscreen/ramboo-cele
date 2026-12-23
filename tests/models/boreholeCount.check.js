// Stage 3 checks for js/models/boreholeCount.js.
import { boreholeCount } from '../../js/models/boreholeCount.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 90 percent: ln 0.1/ln 0.8 = 10.3189, 11
  const h = boreholeCount({ p: 20, C: 90 });
  near(h.x, 10.318851158516171, 'x', 1e-05); near(h.n, 11, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p: u(5, 40), C: u(70, 99) }; let r; try { r = boreholeCount(v); } catch { continue; }
    const q = 1 - v.p / 100; if (1 - q ** r.n < v.C / 100 - 1e-9 || 1 - q ** (r.n - 1) >= v.C / 100) failures.push('not the least number');
  }
  for (const bad of [{ p: 0, C: 90 }]) { let threw = false; try { boreholeCount(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
