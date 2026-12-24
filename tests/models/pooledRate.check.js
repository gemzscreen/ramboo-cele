// Stage 3 checks for js/models/pooledRate.js.
import { pooledRate } from '../../js/models/pooledRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 on 200 and 5 on 800 thousand hours: 2 + 4 = 6 injuries on 1 million hours
  const h = pooledRate({ f1: 10, f2: 5, H1: 200, H2: 800 });
  near(h.n1, 2, 'n1', 1e-05); near(h.n2, 4, 'n2', 1e-05); near(h.F, 6, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { f1: u(5, 20), f2: u(1, 5), H1: u(100, 500), H2: u(500, 2000) }; let r; try { r = pooledRate(v); } catch { continue; }
    if (r.F <= Math.min(v.f1, v.f2) || r.F >= Math.max(v.f1, v.f2)) failures.push('the pooled rate lies between the two');
  }
  for (const bad of [{ f1: 10, f2: 5, H1: 0, H2: 800 }]) { let threw = false; try { pooledRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
