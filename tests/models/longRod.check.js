// Stage 3 checks for js/models/longRod.js.
import { longRod } from '../../js/models/longRod.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 mm, 200 m, 20 kN, 120 MPa: 40.74367 + 15.4 = 56.14367; 48.44367 mm; 79.25633/0.077 = 1029.303 m
  const h = longRod({ d: 25, L: 200, P: 20, sa: 120 });
  near(h.s, 56.14366543152521, 's', 1e-05); near(h.y, 48.44366543152521, 'y', 1e-05); near(h.Lm, 1029.3030463438283, 'Lm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(16, 50), L: u(80, 500), P: u(5, 60), sa: u(100, 165) }; let r; try { r = longRod(v); } catch { continue; }
    const h = longRod({ ...v, L: r.Lm }); near(h.s, v.sa, 'stress at the greatest length');
  }
  for (const bad of [{ d: 25, L: 200, P: 80, sa: 120 }]) { let threw = false; try { longRod(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
