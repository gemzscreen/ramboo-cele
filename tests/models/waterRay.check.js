// Stage 3 checks for js/models/waterRay.js.
import { waterRay } from '../../js/models/waterRay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 30 degrees, 1.33: sin t = 0.665, t = 41.68 degrees; limit asin(1/1.33) = 48.75 degrees; circle 4/sqrt(0.7689) = 4.562 m
  const h = waterRay({ h: 2, q: 30, n: 1.33 });
  near(h.qc, 48.753466631327235, 'qc', 1e-05); near(h.t, 41.68232539333951, 't', 1e-05); near(h.R, 2.508986619616356, 'R', 1e-05); near(h.D, 4.561682567603149, 'D', 1e-05); near(h.x, 1.1547005383792515, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(1, 4), q: u(0, 80), n: 1.33 }; let r; try { r = waterRay(v); } catch { continue; }
    if (r.out !== (r.x < r.D / 2)) failures.push('light leaves only inside the circle'); near(waterRay({ ...v, q: 0 }).R, 100 * (0.33 / 2.33) ** 2, 'straight up'); near(waterRay({ ...v, q: r.qc - 1e-9 }).R, 100, 'whole at the limit', 1e-2);
  }
  for (const bad of [{ h: 2, q: 30, n: 1 }]) { let threw = false; try { waterRay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
