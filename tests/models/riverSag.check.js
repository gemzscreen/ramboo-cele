// Stage 3 checks for js/models/riverSag.js.
import { riverOxygen } from '../../js/models/riverOxygen.js';
import { riverSag } from '../../js/models/riverSag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5 and 1 a day, 20 mg/L, clean at the outlet, t = 2 ln 2: 20(1/2 - 1/4) = 5, half of the demand left
  const h = riverSag({ k1: 0.5, k2: 1, L0: 20, D0: 0, t: 1.3862943611198906 });
  near(h.D, 5, 'D', 1e-05); near(h.B, 10, 'B', 1e-05); near(h.tc, 1.3862943611198906, 'tc', 1e-05); near(h.Dc, 5, 'Dc', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { k1: u(0.2, 0.4), k2: u(0.45, 0.8), L0: u(15, 30), D0: u(0.5, 2), t: u(0, 10) }; let r; try { r = riverSag(v); } catch { continue; }
    near(riverOxygen(v).t, r.tc, 'other solver, time'); near(riverOxygen(v).D, r.Dc, 'other solver, lack'); const e = 1e-4; const f = (t) => riverSag({ ...v, t }).D; near((f(v.t + e) - f(v.t)) / e, v.k1 * riverSag({ ...v, t: v.t + e / 2 }).B - v.k2 * f(v.t + e / 2), 'equation', 1e-3, 1);
  }
  for (const bad of [{ k1: 0.5, k2: 0.5, L0: 20, D0: 0, t: 1 }]) { let threw = false; try { riverSag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
