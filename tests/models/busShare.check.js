// Stage 3 checks for js/models/busShare.js.
import { busShare } from '../../js/models/busShare.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 min, 20 pesos; 30 min, 80 pesos: -2.9 and -3.1; 1/(1 + e^-0.2) = 0.5498340
  const h = busShare({ tb: 50, cb: 20, tc: 30, cc: 80 });
  near(h.Ub, -2.9, 'Ub', 1e-05); near(h.Uc, -3.1, 'Uc', 1e-05); near(h.bus, 54.9834, 'bus', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { tb: u(30, 90), cb: u(10, 50), tc: u(15, 60), cc: u(50, 200) }; let r; try { r = busShare(v); } catch { continue; }
    near(Math.log(r.bus / (100 - r.bus)), r.Ub - r.Uc, 'log of the odds');
  }
  for (const bad of [{ tb: 50, cb: 0, tc: 30, cc: 80 }]) { let threw = false; try { busShare(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
