// Stage 3 checks for js/models/crestSpeed.js.
import { crestSpeed } from '../../js/models/crestSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 50%: 4.905; 3.6(22.1472) = 79.7301
  const h = crestSpeed({ R: 100, s: 50 });
  near(h.a, 4.905, 'a', 1e-05); near(h.V, 79.73004452526037, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(30, 1000), s: u(20, 90) }; let r; try { r = crestSpeed(v); } catch { continue; }
    near(9.81 - (r.V / 3.6) ** 2 / v.R, (9.81 * v.s) / 100, 'push of the road for each kilogram');
  }
  for (const bad of [{ R: 100, s: 100 }]) { let threw = false; try { crestSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
