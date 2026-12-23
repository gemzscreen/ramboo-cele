// Stage 3 checks for js/models/twoRoutes.js.
import { twoRoutes } from '../../js/models/twoRoutes.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 hundred, 10 + 0.5x, 15 + 0.3y: (5 + 9)/0.8 = 17.5; 18.75 min
  const h = twoRoutes({ q: 30, a: 10, b: 0.5, c: 15, d: 0.3 });
  near(h.x, 17.5, 'x', 1e-05); near(h.t, 18.75, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(10, 40), a: u(8, 20), b: u(0.1, 1), c: u(8, 25), d: u(0.1, 1) }; let r; try { r = twoRoutes(v); } catch { continue; }
    near(v.c + v.d * r.y, r.t, 'same time');
  }
  for (const bad of [{ q: 5, a: 10, b: 0.5, c: 40, d: 0.3 }]) { let threw = false; try { twoRoutes(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
