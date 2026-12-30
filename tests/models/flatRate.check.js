// Stage 3 checks for js/models/flatRate.js.
import { flatRate } from '../../js/models/flatRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1%, 12 months: 1.12/12 = 0.0933333; at 1.7880% 0.0933338, so 1.788%
  const h = flatRate({ f: 1, n: 12 });
  near(h.a, 0.09333333333333334, 'a', 0.001); near(h.R, 1.788, 'R', 0.001);
  for (let i = 0; i < runs; i++) {
    const v = { f: u(0.3, 3), n: 3 + Math.floor(60 * rng()) }; let r; try { r = flatRate(v); } catch { continue; }
    let b = 1; for (let j = 0; j < v.n; j++) b = b * (1 + r.R / 100) - r.a; near(b + 1, 1, 'debt at the end', 1e-6); if (r.R <= v.f) failures.push('true rate below the flat rate');
  }
  for (const bad of [{ f: 0, n: 12 }]) { let threw = false; try { flatRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
