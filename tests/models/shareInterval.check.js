// Stage 3 checks for js/models/shareInterval.js.
import { shareInterval } from '../../js/models/shareInterval.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 with 20: sqrt(0.16/100) = 0.04; z = 2: 20 +- 8
  const h = shareInterval({ n: 100, k: 20, z: 2 });
  near(h.m, 8, 'm', 1e-05); near(h.lo, 12, 'lo', 1e-05); near(h.hi, 28, 'hi', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(100, 1000), k: u(20, 90), z: 1.96 }; let r; try { r = shareInterval(v); } catch { continue; }
    near(shareInterval({ ...v, n: 4 * v.n, k: 4 * v.k }).m, r.m / 2, 'four times the sample');
  }
  for (const bad of [{ n: 100, k: 100, z: 2 }]) { let threw = false; try { shareInterval(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
