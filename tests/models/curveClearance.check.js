// Stage 3 checks for js/models/curveClearance.js.
import { curveClearance } from '../../js/models/curveClearance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: S = 120, R = 200: half angle 0.3 rad, 17.18873°; 200(1 - 0.9553365) = 8.9327022 m.
  const h = curveClearance({ S: 120, R: 200 }); near(h.m, 8.9327022, 'm'); near(h.approx, 9, 'approx');
  for (let i = 0; i < runs; i++) { const v = { S: u(50, 200), R: u(100, 600) }; const r = curveClearance(v); const half = v.S / (2 * v.R); const chord = 2 * v.R * Math.sin(v.S / (2 * v.R)); near((v.R - r.m) ** 2 + (chord / 2) ** 2, v.R ** 2, 'point on the circle'); if (r.approx < r.m || r.approx - r.m > (r.m * half * half) / 11) failures.push('approximation is outside its series bound'); }
  for (const bad of [{ S: 700, R: 200 }]) { let threw = false; try { curveClearance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
