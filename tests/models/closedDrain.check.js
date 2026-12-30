// Stage 3 checks for js/models/closedDrain.js.
import { closedDrain } from '../../js/models/closedDrain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 kPa, 30 degrees, 0.75: 200/(0.5 + 0.75) = 160; 80; 120; e3 = 80, e1 = 240; asin(160/560) = 16.6015
  const h = closedDrain({ s: 200, f: 30, A: 0.75 });
  near(h.q, 160, 'q', 1e-05); near(h.u, 120, 'u', 1e-05); near(h.e1, 240, 'e1', 1e-05); near(h.t, 16.601549599020235, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(50, 500), f: u(18, 35), A: u(0.4, 1.2) }; let r; try { r = closedDrain(v); } catch { continue; }
    near((r.e1 - r.e3) / (r.e1 + r.e3), r.k, 'failure in effective stresses'); near(r.e1 + r.u - (r.e3 + r.u), r.q, 'total difference');
  }
  for (const bad of [{ s: 0, f: 30, A: 0.75 }]) { let threw = false; try { closedDrain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
