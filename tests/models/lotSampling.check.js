// Stage 3 checks for js/models/lotSampling.js.
import { lotSampling } from '../../js/models/lotSampling.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 pieces, 4 bad, 3 taken: 560/1140 = 0.491228070
  const h = lotSampling({ N: 20, D: 4, n: 3 });
  near(h.none, 0.49122807, 'none', 1e-05); near(h.some, 0.50877193, 'some', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: 12 + Math.floor(20 * rng()), D: 1 + Math.floor(5 * rng()), n: 2 + Math.floor(3 * rng()) }; let r; try { r = lotSampling(v); } catch { continue; }
    let p = 1; for (let i = 0; i < v.n; i++) p *= (v.N - v.D - i) / (v.N - i); near(p, r.none, 'one piece after another');
  }
  for (const bad of [{ N: 20, D: 19, n: 3 }]) { let threw = false; try { lotSampling(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
