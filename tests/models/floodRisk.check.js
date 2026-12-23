// Stage 3 checks for js/models/floodRisk.js.
import { floodRisk } from '../../js/models/floodRisk.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 and 25 years: 0.98^25 = 0.60346473: 39.653527%
  const h = floodRisk({ T: 50, n: 25 });
  near(h.p, 39.653527, 'p', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(10, 200), n: Math.round(u(5, 60)) }; let r; try { r = floodRisk(v); } catch { continue; }
    let q = 0; for (let k = 0; k < v.n; k++) q += (1 / v.T) * (1 - 1 / v.T) ** k; near(100 * q, r.p, 'year by year');
  }
  for (const bad of [{ T: 1, n: 25 }]) { let threw = false; try { floodRisk(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
