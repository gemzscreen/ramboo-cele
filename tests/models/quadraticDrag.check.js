// Stage 3 checks for js/models/quadraticDrag.js.
import { quadraticDrag } from '../../js/models/quadraticDrag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9.81 m/s, ln 2 s: tanh(ln 2) = 0.6; 9.81 ln 1.25
  const h = quadraticDrag({ vt: 9.81, t: 0.6931471805599453 });
  near(h.v, 5.886, 'v', 1e-05); near(h.y, 2.189038238392398, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { vt: u(8, 60), t: u(0.5, 6) }; let r; try { r = quadraticDrag(v); } catch { continue; }
    let [s, y] = [0, 0]; const n = 5000; const h = v.t / n; for (let i = 0; i < n; i++) { const m = s + (h / 2) * 9.81 * (1 - (s / v.vt) ** 2); y += h * m; s += h * 9.81 * (1 - (m / v.vt) ** 2); } near(s, r.v, 'step by step', 1e-5); near(y, r.y, 'distance', 1e-4);
  }
  for (const bad of [{ vt: 0, t: 1 }]) { let threw = false; try { quadraticDrag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
