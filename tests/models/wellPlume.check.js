// Stage 3 checks for js/models/wellPlume.js.
import { wellPlume } from '../../js/models/wellPlume.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 20 m/day at 5 m per km: 0.1/0.25 = 0.4 m/day; 25 m in 62.5 days; 10^-6.25 = 5.623413e-7 alive
  const h = wellPlume({ t: 30, x: 25, K: 20, i: 5 }); near(h.v, 0.4, 'v'); near(h.days, 62.5, 'days'); near(h.front, 12, 'front'); near(h.left * 1e7, 5.623413, 'left', 1e-5);
  for (let k = 0; k < runs; k++) { const v = { t: 0, x: u(5, 100), K: u(1, 50), i: u(1, 20) }; const r = wellPlume(v); near(wellPlume({ ...v, t: r.days }).front, v.x, 'arrival'); near(r.v * 0.25 * 1000, v.K * v.i, 'Darcy'); }
  for (const bad of [{ t: 0, x: 0, K: 20, i: 5 }]) { let threw = false; try { wellPlume(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
