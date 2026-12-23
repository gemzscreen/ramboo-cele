// Stage 3 checks for js/models/trapezoidDistance.js.
import { trapezoidDistance } from '../../js/models/trapezoidDistance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 s; 4, 7, 9, 10: 5(4 + 7 + 9 + 5) = 125 m.
  near(trapezoidDistance({ h: 5, v1: 4, v2: 7, v3: 9, v4: 10 }).d, 125, 'd');
  for (let i = 0; i < runs; i++) { const v = { h: u(1, 10), v1: u(1, 9), v2: u(3, 14), v3: u(5, 18), v4: u(6, 22) }; const r = trapezoidDistance(v); const s = [0, v.v1, v.v2, v.v3, v.v4]; let d = 0; for (let k = 0; k < 4; k++) d += ((s[k] + s[k + 1]) / 2) * v.h; near(r.d, d, 'strips'); near(r.d, (r.left + r.right) / 2, 'mean of both sums'); }
  for (const bad of [{ h: 0, v1: 4, v2: 7, v3: 9, v4: 10 }]) { let threw = false; try { trapezoidDistance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
