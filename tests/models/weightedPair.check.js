// Stage 3 checks for js/models/weightedPair.js.
import { weightedPair } from '../../js/models/weightedPair.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400.050 and 400.110 m, 10 and 20 mm: weights 4 and 1; 12 mm; 8.9442719
  const h = weightedPair({ x1: 400.05, x2: 400.11, E1: 10, E2: 20 });
  near(h.w, 4, 'w', 1e-6); near(h.mm, 12, 'mm', 1e-6); near(h.E, 8.94427191, 'E', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { x1: u(100, 500), x2: u(501, 502), E1: u(3, 30), E2: u(3, 30) }; let r; try { r = weightedPair(v); } catch { continue; }
    near(((r.x - v.x1) / v.E1 ** 2) / ((v.x2 - r.x) / v.E2 ** 2), 1, 'pulls of the two results', 1e-6);
  }
  for (const bad of [{ x1: 400.05, x2: 400.11, E1: 0, E2: 20 }]) { let threw = false; try { weightedPair(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
