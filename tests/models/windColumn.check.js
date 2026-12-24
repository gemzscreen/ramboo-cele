// Stage 3 checks for js/models/windColumn.js.
import { windColumn } from '../../js/models/windColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200, 100, 300 kN, 24: 280; 400; 590; 120 kN; 120/21.6 = 5.555556 m3
  const h = windColumn({ D: 200, L: 100, W: 300, s: 24 });
  near(h.Pu, 590, 'Pu', 1e-05); near(h.U, 120, 'U', 1e-05); near(h.V, 5.555555555555555, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(100, 500), L: u(50, 300), W: u(200, 900), s: 24 }; let r; try { r = windColumn(v); } catch { continue; }
    near(0.9 * (v.D + v.s * r.V), v.W, 'no uplift with the concrete added');
  }
  for (const bad of [{ D: 200, L: 100, W: 150, s: 24 }]) { let threw = false; try { windColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
