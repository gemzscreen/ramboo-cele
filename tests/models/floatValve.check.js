// Stage 3 checks for js/models/floatValve.js.
import { floatValve } from '../../js/models/floatValve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5 and 0.2 m, 0.15 and 0.05 kN, 1 m: 1.077874; 2.126194/1.618003 = 1.314085 m; 0.404988 kN
  const h = floatValve({ D: 0.5, d: 0.2, Wf: 0.15, Wp: 0.05, c: 1 });
  near(h.h1, 1.0778739782712639, 'h1', 1e-05); near(h.h, 1.3140856797956568, 'h', 1e-05); near(h.F, 0.4049883801394747, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(0.4, 0.9), d: u(0.1, 0.3), Wf: u(0.05, 0.4), Wp: u(0.03, 0.2), c: u(0.5, 2) }; let r; try { r = floatValve(v); } catch { continue; }
    near(9.81 * r.Af * r.y, v.Wf + v.Wp + r.F, 'upright forces at opening'); if (r.h <= r.h1) failures.push('the plate opens before the chain is tight');
  }
  for (const bad of [{ D: 0.2, d: 0.5, Wf: 0.15, Wp: 0.05, c: 1 }]) { let threw = false; try { floatValve(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
