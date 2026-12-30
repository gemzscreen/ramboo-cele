// Stage 3 checks for js/models/addedWorkers.js.
import { addedWorkers } from '../../js/models/addedWorkers.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 workers, 50 days, 20 gone, 30%, 80%: 20(20)(70)/(30 x 30) = 31.1111; 11.1111/0.8 = 13.8889: 14
  const h = addedWorkers({ N: 20, T: 50, t: 20, p: 30, e: 80 });
  near(h.need, 31.11111111111111, 'need', 1e-05); near(h.x, 13.88888888888889, 'x', 1e-05); near(h.n, 14, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(10, 60), T: u(40, 100), t: u(10, 38), p: u(10, 60), e: u(50, 100) }; let r; try { r = addedWorkers(v); } catch { continue; }
    const rate = v.p / (v.N * v.t); near(v.p + rate * (v.N + (r.x * v.e) / 100) * (v.T - v.t), 100, 'done on the last day');
  }
  for (const bad of [{ N: 20, T: 50, t: 60, p: 30, e: 80 }]) { let threw = false; try { addedWorkers(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
