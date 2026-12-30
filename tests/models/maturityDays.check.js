// Stage 3 checks for js/models/maturityDays.js.
import { maturityDays } from '../../js/models/maturityDays.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7 days, 14 degrees: 210/24 = 8.75
  const h = maturityDays({ t: 7, T: 14 });
  near(h.D, 8.75, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(2, 20), T: u(5, 40) }; let r; try { r = maturityDays(v); } catch { continue; }
    near(maturityDays({ t: v.t, T: 20 }).D, v.t, 'at 20 degrees'); near(r.D * (v.T + 10), r.M, 'maturity');
  }
  for (const bad of [{ t: 7, T: -12 }]) { let threw = false; try { maturityDays(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
