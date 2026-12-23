// Stage 3 checks for js/models/curveWidening.js.
import { curveWidening } from '../../js/models/curveWidening.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 lanes, 100 m, 6 m, 50 km/h: 2(0.180162) + 0.5 = 0.860325
  const h = curveWidening({ n: 2, R: 100, L: 6, V: 50 });
  near(h.W, 0.8603245845155243, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 2, R: u(40, 300), L: u(5, 9), V: u(30, 80) }; let r; try { r = curveWidening(v); } catch { continue; }
    near((v.n * v.L * v.L) / (2 * v.R), r.track, 'L squared over 2R', 0.02);
  }
  for (const bad of [{ n: 2, R: 5, L: 6, V: 50 }]) { let threw = false; try { curveWidening(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
