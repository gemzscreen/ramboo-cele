// Stage 3 checks for js/models/slowFall.js.
import { slowFall } from '../../js/models/slowFall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m/s2, 10 m/s, after 2 ln 2 s: half of 10 = 5 m/s; x = 10(2 ln 2 - 1) = 3.862944 m
  const h = slowFall({ a: 5, vt: 10, t: 2 * Math.log(2) });
  near(h.v, 5, 'v', 1e-05); near(h.x, 3.8629436111989057, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(2, 9), vt: u(1, 12), t: u(0.2, 4) }; let r; try { r = slowFall(v); } catch { continue; }
    near(v.a * (1 - r.v / v.vt) * r.T, v.vt - r.v, 'speed still to gain'); near(v.a * v.t - r.x / r.T, r.v, 'momentum');
  }
  for (const bad of [{ a: 5, vt: 0, t: 1 }]) { let threw = false; try { slowFall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
