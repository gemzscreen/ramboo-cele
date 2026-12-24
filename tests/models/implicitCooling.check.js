// Stage 3 checks for js/models/implicitCooling.js.
import { implicitCooling } from '../../js/models/implicitCooling.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 and 30, 0.5 per hour, 2 h: factor 2; 60, then 45; exact 30 + 60 e^-2 = 38.12012
  const h = implicitCooling({ T0: 90, A: 30, k: 0.5, h: 2 });
  near(h.T1, 60, 'T1', 1e-05); near(h.T2, 45, 'T2', 1e-05); near(h.E, 38.12011699419676, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T0: u(60, 95), A: u(22, 34), k: u(0.1, 0.6), h: u(0.5, 3) }; let r; try { r = implicitCooling(v); } catch { continue; }
    near((r.T2 - r.T1) / v.h, -v.k * (r.T2 - v.A), 'slope at the end of the step'); if (r.T2 <= r.E) failures.push('the implicit value stays above the exact one');
  }
  for (const bad of [{ T0: 30, A: 30, k: 0.5, h: 2 }]) { let threw = false; try { implicitCooling(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
