// Stage 3 checks for js/models/weldedAngle.js.
import { weldedAngle } from '../../js/models/weldedAngle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 x 10, 150 mm, 400 kN: 1900; 10 900/380 = 28.6842; 0.808772; 461 kN; 0.701754; 96.1765
  const h = weldedAngle({ b: 100, t: 10, L: 150, Pu: 400 });
  near(h.x, 28.68421052631579, 'x', 1e-05); near(h.R, 461, 'R', 1e-05); near(h.Lm, 96.17647058823529, 'Lm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(75, 150), t: u(6, 16), L: u(100, 300), Pu: u(150, 400) }; let r; try { r = weldedAngle(v); } catch { continue; }
    near((v.b * v.t * (v.t / 2) + (v.b - v.t) * v.t * ((v.b + v.t) / 2)) / r.A, r.x, 'center by two rectangles'); near(weldedAngle({ ...v, L: r.Lm }).R, v.Pu, 'strength at the least length');
  }
  for (const bad of [{ b: 100, t: 10, L: 20, Pu: 400 }]) { let threw = false; try { weldedAngle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
