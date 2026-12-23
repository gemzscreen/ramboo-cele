// Stage 3 checks for js/models/groupedMedian.js.
import { groupedMedian } from '../../js/models/groupedMedian.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8, 20, 40, 22, 10: N 100, 60 + 10(22)/40 = 65.5; mean (360 + 1100 + 2600 + 1650 + 850)/100 = 65.6
  const h = groupedMedian({ f1: 8, f2: 20, f3: 40, f4: 22, f5: 10 });
  near(h.median, 65.5, 'median', 1e-05); near(h.mean, 65.6, 'mean', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { f1: u(4, 12), f2: u(10, 25), f3: u(25, 45), f4: u(10, 30), f5: u(3, 12) }; let r; try { r = groupedMedian(v); } catch { continue; }
    near(r.F + (v.f3 * (r.median - 60)) / 10, r.N / 2, 'half are slower');
  }
  for (const bad of [{ f1: 50, f2: 20, f3: 10, f4: 5, f5: 5 }]) { let threw = false; try { groupedMedian(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
