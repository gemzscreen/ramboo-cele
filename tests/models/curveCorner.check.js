// Stage 3 checks for js/models/curveCorner.js.
import { curveCorner } from '../../js/models/curveCorner.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 90 deg: 10000 - 7853.982 = 2146.018 m2
  const h = curveCorner({ R: 100, I: 90 });
  near(h.T, 100, 'T', 1e-05); near(h.A, 2146.018366025517, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(50, 400), I: u(20, 120) }; let r; try { r = curveCorner(v); } catch { continue; }
    const h = (v.I * Math.PI) / 360; let s = 0; const m = 20000; for (let i = 0; i < m; i++) { const a = (h * (i + 0.5)) / m; s += v.R * v.R * Math.tan(a) ** 2 * (h / m); } near(s, r.A, 'swept along the tangent', 1e-3);
  }
  for (const bad of [{ R: 100, I: 180 }]) { let threw = false; try { curveCorner(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
