// Stage 3 checks for js/models/bracketTruss.js.
import { bracketTruss } from '../../js/models/bracketTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 kN, 4 m, 3 m, 1200 and 600 mm²: T = 100, C = 80, e2 = 100(5000)/(600 × 200) = 4.1666667, e1 = 1.3333333; drop = (416.66667 + 106.66667)/60 = 8.7222222.
  const h = bracketTruss({ P: 60, x: 4, h: 3, A1: 1200, A2: 600 });
  near(h.T, 100, 'T'); near(h.e2, 4.1666667, 'e2'); near(h.drop, 8.7222222, 'drop');
  for (let i = 0; i < runs; i++) {
    const v = { P: u(20, 150), x: u(2, 6), h: u(1, 5), A1: u(500, 3000), A2: u(300, 2000) }; const r = bracketTruss(v);
    // Geometry of small movements: the joint moves in by e1, and the tie must stretch by e2 along itself.
    near((-r.e1 * v.x + r.drop * v.h) / r.tie, r.e2, 'compatibility'); near((r.T * v.h) / r.tie, v.P, 'vertical'); near((r.T * v.x) / r.tie, r.C, 'horizontal');
  }
  for (const bad of [{ P: 60, x: 4, h: 0, A1: 1200, A2: 600 }]) { let threw = false; try { bracketTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
