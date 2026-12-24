// Stage 3 checks for js/models/fallingPole.js.
import { fallingPole } from '../../js/models/fallingPole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9 m, 60 deg: v^2 = 3(9.81)(9)(0.5) = 132.435, v = 11.50804
  const h = fallingPole({ L: 9, q: 60 });
  near(h.v, 11.508040667289979, 'v', 1e-05); near(h.drop, 2.25, 'drop', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 15), q: u(20, 90) }; let r; try { r = fallingPole(v); } catch { continue; }
    near(0.5 * ((v.L * v.L) / 3) * r.w * r.w, 9.81 * r.drop, 'energy per kilogram');
  }
  for (const bad of [{ L: 9, q: 120 }]) { let threw = false; try { fallingPole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
