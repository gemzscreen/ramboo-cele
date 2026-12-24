// Stage 3 checks for js/models/twoLoopGauge.js.
import { twoLoopGauge } from '../../js/models/twoLoopGauge.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.30, 0.40, 0.60, 0.20 m: 53.3664; 51.4044; 91.4292; 85.5432 kPa; 8.72 m
  const h = twoLoopGauge({ h1: 0.3, h2: 0.4, a: 0.6, c: 0.2 });
  near(h.p1, 53.3664, 'p1', 1e-05); near(h.pA, 85.5432, 'pA', 1e-05); near(h.hw, 8.72, 'hw', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h1: u(0.1, 0.8), h2: u(0.1, 0.8), a: u(0.2, 1.5), c: u(0.05, 0.6) }; let r; try { r = twoLoopGauge(v); } catch { continue; }
    near(r.hw, 13.6 * (v.h1 + v.h2) - v.a - v.c, 'heights of water');
  }
  for (const bad of [{ h1: 0.3, h2: 0.4, a: 0, c: 0.2 }]) { let threw = false; try { twoLoopGauge(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
