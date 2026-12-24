// Stage 3 checks for js/models/cableFault.js.
import { cableFault } from '../../js/models/cableFault.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 m, 300 and 100 ohm: 1200/4 = 300 m
  const h = cableFault({ L: 600, P: 300, Q: 100 });
  near(h.x, 300, 'x', 1e-05); near(h.rest, 900, 'rest', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(200, 3000), P: u(200, 900), Q: u(20, 190) }; let r; try { r = cableFault(v); } catch { continue; }
    near(v.P / v.Q, r.rest / r.x, 'bridge in balance'); if (r.x > v.L) failures.push('the fault is in this cable');
  }
  for (const bad of [{ L: 600, P: 100, Q: 100 }]) { let threw = false; try { cableFault(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
