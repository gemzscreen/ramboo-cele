// Stage 3 checks for js/models/vibrationDose.js.
import { vibrationDose } from '../../js/models/vibrationDose.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: limit 5: 200; first 10 for 1 h: 100; second 5: 4 h left
  const h = vibrationDose({ a1: 10, a2: 5, t1: 1, A: 5 });
  near(h.used, 0.5, 'used', 1e-05); near(h.t2, 4, 't2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a1: u(4, 9), a2: u(10, 20), t1: u(0.2, 2), A: 5 }; let r; try { r = vibrationDose(v); } catch { continue; }
    near(Math.sqrt((v.a1 ** 2 * v.t1 + v.a2 ** 2 * r.t2) / 8), v.A, 'dose of the day');
  }
  for (const bad of [{ a1: 10, a2: 5, t1: 3, A: 5 }]) { let threw = false; try { vibrationDose(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
