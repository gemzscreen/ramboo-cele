// Stage 3 checks for js/models/twinPumps.js.
import { twinPumps } from '../../js/models/twinPumps.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 and 20 m, 0.005 and 0.0025: 30/0.0075 = 4000, 63.24555; 30/0.00375 = 8000, 89.44272; head 40 m; 35.09732 kW
  const h = twinPumps({ H0: 50, Hs: 20, a: 0.005, k: 0.0025 });
  near(h.Q1, 63.245553203367585, 'Q1', 1e-05); near(h.Q2, 89.44271909999159, 'Q2', 1e-05); near(h.H2, 40, 'H2', 1e-05); near(h.P, 35.0973229748367, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H0: u(35, 90), Hs: u(10, 30), a: u(0.002, 0.01), k: u(0.001, 0.008) }; let r; try { r = twinPumps(v); } catch { continue; }
    near(v.H0 - v.a * (r.Q2 / 2) ** 2, r.H2, 'each pump gives half'); if (r.Q2 >= 2 * r.Q1) failures.push('two pumps never double the flow on one main');
  }
  for (const bad of [{ H0: 20, Hs: 20, a: 0.005, k: 0.0025 }]) { let threw = false; try { twinPumps(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
