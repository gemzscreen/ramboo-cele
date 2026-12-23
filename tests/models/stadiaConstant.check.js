// Stage 3 checks for js/models/stadiaConstant.js.
import { stadiaConstant } from '../../js/models/stadiaConstant.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 m, 1.215, 0.85: 98.765432; 83.950617
  const h = stadiaConstant({ D: 120, i: 1.215, x: 0.85 });
  near(h.K, 98.765432, 'K', 1e-6); near(h.d, 83.950617, 'd', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(60, 200), i: u(0.6, 2), x: u(0.4, 2.5) }; let r; try { r = stadiaConstant(v); } catch { continue; }
    near(r.d / v.x, v.D / v.i, 'same constant');
  }
  for (const bad of [{ D: 120, i: 0, x: 0.85 }]) { let threw = false; try { stadiaConstant(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
