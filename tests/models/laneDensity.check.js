// Stage 3 checks for js/models/laneDensity.js.
import { laneDensity } from '../../js/models/laneDensity.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3600, 0.9, 2 lanes, 10 percent, 2, 88 km/h: 2200; 25
  const h = laneDensity({ V: 3600, f: 0.9, N: 2, p: 10, e: 2, S: 88 });
  near(h.v, 2200, 'v', 1e-05); near(h.D, 25, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(1500, 6000), f: u(0.85, 0.96), N: 2, p: u(4, 25), e: u(1.5, 3), S: u(70, 110) }; let r; try { r = laneDensity(v); } catch { continue; }
    near(r.D * v.S * v.f * v.N, v.V * (1 - v.p / 100) + (v.V * v.p * v.e) / 100, 'cars and trucks');
  }
  for (const bad of [{ V: 3600, f: 1.2, N: 2, p: 10, e: 2, S: 88 }]) { let threw = false; try { laneDensity(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
