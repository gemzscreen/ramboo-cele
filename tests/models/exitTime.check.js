// Stage 3 checks for js/models/exitTime.js.
import { exitTime } from '../../js/models/exitTime.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360 people, 2 stairs, 1.2 m, 50: 3 min; 30 m at 20: 1.5; 4.5 min
  const h = exitTime({ N: 360, k: 2, w: 1.2, f: 50, s: 30, v: 20 });
  near(h.t1, 3, 't1', 1e-05); near(h.t, 4.5, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(100, 900), k: 2, w: u(1.1, 2), f: u(40, 70), s: u(10, 60), v: u(15, 35) }; let r; try { r = exitTime(v); } catch { continue; }
    near((r.t - r.t2) * v.k * v.w * v.f, v.N, 'people who passed');
  }
  for (const bad of [{ N: 360, k: 0, w: 1.2, f: 50, s: 30, v: 20 }]) { let threw = false; try { exitTime(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
