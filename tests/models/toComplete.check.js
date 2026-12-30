// Stage 3 checks for js/models/toComplete.js.
import { toComplete } from '../../js/models/toComplete.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50, 22 spent, 40%: 20; 0.909091; 30/28 = 1.07143
  const h = toComplete({ B: 50, A: 22, p: 40 });
  near(h.E, 20, 'E', 1e-05); near(h.T, 1.0714285714285714, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(20, 200), A: u(5, 18), p: u(10, 80) }; let r; try { r = toComplete(v); } catch { continue; }
    near(v.A + (v.B - r.E) / r.T, v.B, 'cost at the end');
  }
  for (const bad of [{ B: 50, A: 52, p: 40 }]) { let threw = false; try { toComplete(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
