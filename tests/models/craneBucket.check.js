// Stage 3 checks for js/models/craneBucket.js.
import { craneBucket } from '../../js/models/craneBucket.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 m, 40 and 60 m/min, 2.75 min: cycle 4; 45/0.8 = 56.25, so 57 buckets; 57(4)/50 = 4.56 h
  const h = craneBucket({ H: 30, up: 40, dn: 60, f: 2.75, q: 0.8, V: 45, m: 50 });
  near(h.cyc, 4, 'cyc', 1e-05); near(h.N, 57, 'N', 1e-05); near(h.T, 4.56, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(10, 60), up: u(20, 60), dn: u(30, 90), f: u(1, 5), q: u(0.4, 2), V: u(15, 80), m: u(40, 55) }; let r; try { r = craneBucket(v); } catch { continue; }
    near(r.N * r.cyc, r.T * v.m, 'all cycles'); if (!(r.N * v.q >= v.V - 1e-6 && (r.N - 1) * v.q < v.V)) failures.push('number of buckets');
  }
  for (const bad of [{ H: 0, up: 40, dn: 60, f: 2.75, q: 0.8, V: 45, m: 50 }]) { let threw = false; try { craneBucket(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
