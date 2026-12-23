// Stage 3 checks for js/models/cementTests.js.
import { cementTests } from '../../js/models/cementTests.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.4 to 20.8 mL, 70, 74 and 72 kN: 64/20.4 = 3.1372549; mean 72/2.5 = 28.8; spread 1.6; 5.55555556%
  const h = cementTests({ V1: 0.4, V2: 20.8, P1: 70, P2: 74, P3: 72 });
  near(h.density, 3.1372549, 'density', 1e-05); near(h.mean, 28.8, 'mean', 1e-05); near(h.range, 5.55555556, 'range', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V1: u(0, 1), V2: u(20, 23), P1: u(40, 100), P2: u(40, 100), P3: u(40, 100) }; let r; try { r = cementTests(v); } catch { continue; }
    near(r.density * (v.V2 - v.V1), 64, 'mass'); near(3 * r.mean * 2500, 1000 * (v.P1 + v.P2 + v.P3), 'loads'); near(r.high - r.low, r.spread, 'spread', 1e-6);
  }
  for (const bad of [{ V1: 1, V2: 0.5, P1: 70, P2: 74, P3: 72 }]) { let threw = false; try { cementTests(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
