// Stage 3 checks for js/models/jointOpening.js.
import { jointOpening } from '../../js/models/jointOpening.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m, 25 C, 10, 300, 0.8: 1.0; 1.2; 2.2
  const h = jointOpening({ L: 5, dT: 25, a: 10, e: 300, C: 0.8 });
  near(h.heat, 1, 'heat', 1e-05); near(h.dry, 1.2, 'dry', 1e-05); near(h.w, 2.2, 'w', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 8), dT: u(10, 40), a: u(8, 12), e: u(100, 500), C: u(0.6, 0.85) }; let r; try { r = jointOpening(v); } catch { continue; }
    near(((v.a * v.dT + v.e) * 1e-6 * v.L * 1000 * v.C), r.w, 'strain times length');
  }
  for (const bad of [{ L: 0, dT: 25, a: 10, e: 300, C: 0.8 }]) { let threw = false; try { jointOpening(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
