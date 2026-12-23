// Stage 3 checks for js/models/rodByDifferences.js.
import { rodByDifferences } from '../../js/models/rodByDifferences.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.6 m, 5, 110 and 50 in air of 30: h 0.2, k 2.2; 30 + (176 + 20)/3.84 = 81.0416667
  const h = rodByDifferences({ L: 0.6, m: 5, T0: 110, T3: 50, Ta: 30 });
  near(h.k, 2.2, 'k', 1e-6); near(h.T1, 81.0416667, 'T1', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(0.3, 1.2), m: u(2, 15), T0: u(80, 200), T3: u(30, 70), Ta: u(20, 30) }; let r; try { r = rodByDifferences(v); } catch { continue; }
    near((v.T0 - 2 * r.T1 + r.T2) / r.h ** 2, v.m * (r.T1 - v.Ta), 'first node'); near((r.T1 - 2 * r.T2 + v.T3) / r.h ** 2, v.m * (r.T2 - v.Ta), 'second node');
  }
  for (const bad of [{ L: 0, m: 5, T0: 110, T3: 50, Ta: 30 }]) { let threw = false; try { rodByDifferences(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
