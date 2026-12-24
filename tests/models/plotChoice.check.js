// Stage 3 checks for js/models/plotChoice.js.
import { plotChoice } from '../../js/models/plotChoice.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240 m2, 12 m wide, 2 and 3 m: 16 x 26 = 416; best width sqrt 160: 264 + 4 sqrt(1440) = 415.7893
  const h = plotChoice({ A: 240, w: 12, a: 2, b: 3 });
  near(h.d, 20, 'd', 1e-05); near(h.S, 416, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: 240, w: u(8, 30), a: u(1, 4), b: u(1, 6) }; let r; try { r = plotChoice(v); } catch { continue; }
    near(r.best.S, (Math.sqrt(v.A) + 2 * Math.sqrt(v.a * v.b)) ** 2, 'closed form'); if (r.extra < -1e-9) failures.push('never below the least');
  }
  for (const bad of [{ A: 240, w: 0, a: 2, b: 3 }]) { let threw = false; try { plotChoice(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
