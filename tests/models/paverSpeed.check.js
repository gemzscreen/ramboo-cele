// Stage 3 checks for js/models/paverSpeed.js.
import { paverSpeed } from '../../js/models/paverSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 t/h, 4 m, 50 mm, 2.5: 2/(4 x 0.05 x 2.5) = 4 m/min; 1000/240 = 4.166667 h
  const h = paverSpeed({ Q: 120, w: 4, t: 50, r: 2.5 });
  near(h.v, 4, 'v', 1e-05); near(h.T, 4.166666666666667, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(60, 200), w: u(3, 6), t: u(40, 80), r: u(2.3, 2.5) }; let r; try { r = paverSpeed(v); } catch { continue; }
    near((r.v * 60 * v.w * v.t * v.r) / 1000, v.Q, 'tons in an hour');
  }
  for (const bad of [{ Q: 120, w: 0, t: 50, r: 2.5 }]) { let threw = false; try { paverSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
