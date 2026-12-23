// Stage 3 checks for js/models/stokesSettling.js.
import { stokesSettling } from '../../js/models/stokesSettling.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.0e-3 Pa.s, 2.65, 120 mm, 10 min, 2 um: v = 0.2 mm/s; k = 9810(1.65)/0.018 = 899250; d = sqrt(2.224076e-10) = 14.91333 um; 0.12/(3.597e-6)/60 = 556.01891
  const h = stokesSettling({ mu: 1, Gs: 2.65, L: 120, t: 10, d2: 2 });
  near(h.v1, 0.2, 'v1', 1e-05); near(h.d, 14.91333, 'd', 1e-05); near(h.t2, 556.01891, 't2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { mu: u(0.8, 1.2), Gs: u(2.6, 2.75), L: u(80, 200), t: u(1, 60), d2: u(1, 10) }; let r; try { r = stokesSettling(v); } catch { continue; }
    // Drag 3 pi mu v d balances the submerged weight of the grain.
    const d = r.d * 1e-6; near(3 * Math.PI * v.mu * 1e-3 * (r.v1 / 1000) * d, ((Math.PI * d ** 3) / 6) * 9810 * (v.Gs - 1), 'drag and weight'); near(r.t2 / v.t, (r.d / v.d2) ** 2, 'times and diameters');
  }
  for (const bad of [{ mu: 1, Gs: 1, L: 120, t: 10, d2: 2 }]) { let threw = false; try { stokesSettling(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
