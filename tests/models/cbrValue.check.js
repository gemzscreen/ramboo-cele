// Stage 3 checks for js/models/cbrValue.js.
import { cbrValue } from '../../js/models/cbrValue.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5.8 and 8.2 kN: 43.4782609 and 40.959041
  const h = cbrValue({ P1: 5.8, P2: 8.2 });
  near(h.a, 43.4782609, 'a', 1e-05); near(h.b, 40.959041, 'b', 1e-05); near(h.cbr, 43.4782609, 'cbr', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(1, 9), P2: u(9, 15) }; let r; try { r = cbrValue(v); } catch { continue; }
    near((r.a / 100) * 13.34, v.P1, 'load at 2.5 mm'); near((r.b / 100) * 20.02, v.P2, 'load at 5.0 mm'); if (r.cbr < r.a || r.cbr < r.b) failures.push('not the larger');
  }
  for (const bad of [{ P1: 5.8, P2: 0 }]) { let threw = false; try { cbrValue(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
