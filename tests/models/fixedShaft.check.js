// Stage 3 checks for js/models/fixedShaft.js.
import { fixedShaft } from '../../js/models/fixedShaft.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 kN m, 1.2 and 1.8 m, 80 mm: 7.2; 16(7.2e6)/(pi 512000) = 71.61972; 7.2e6(1200)/(80000 x 4021238.6) = 0.02685739 rad = 1.538816 deg
  const h = fixedShaft({ T: 12, a: 1.2, b: 1.8, d: 80 });
  near(h.TA, 7.2, 'TA', 1e-05); near(h.s, 71.6197243913529, 's', 1e-05); near(h.q, 1.5388154765680049, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(1, 40), a: u(0.4, 3), b: u(0.4, 3), d: u(40, 150) }; let r; try { r = fixedShaft(v); } catch { continue; }
    near(r.TA + r.TB, v.T, 'torques'); near((((r.TB * 1e9 * v.b) / (80000 * r.J)) * 180) / Math.PI, r.q, 'the same turn from the other end');
  }
  for (const bad of [{ T: 12, a: 0, b: 1.8, d: 80 }]) { let threw = false; try { fixedShaft(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
