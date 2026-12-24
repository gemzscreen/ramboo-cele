// Stage 3 checks for js/models/drainedClay.js.
import { drainedClay } from '../../js/models/drainedClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m and 0.3 m drains, 2 m2 a year, 6 months: 76.8024% by the drains (see sandDrains); up and down 1 m2 a year, 4 m: T = 1/32 = 0.03125, U = 200 sqrt(0.03125/pi) = 19.94711%; both 100 - 23.19761(0.8005289) = 81.42964
  const h = drainedClay({ s: 2, dw: 0.3, H: 4, ch: 2, cv: 1, t: 6, U0: 90 });
  near(h.Ur, 76.80241553477299, 'Ur', 1e-05); near(h.Uv, 19.947114020071634, 'Uv', 1e-05); near(h.U, 81.42966415795425, 'U', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(1, 4), dw: 0.3, H: u(2, 8), ch: u(0.5, 5), cv: u(0.3, 3), t: u(1, 24), U0: 90 }; let r; try { r = drainedClay(v); } catch { continue; }
    near(drainedClay({ ...v, t: r.t0 }).U, v.U0, 'time with drains', 1e-4); near(drainedClay({ ...v, t: r.n0 }).Uv, v.U0, 'time without drains', 1e-4); if (r.t0 >= r.n0 || r.U < r.Ur || r.U < r.Uv) failures.push('drains always help');
  }
  for (const bad of [{ s: 2, dw: 0.3, H: 0, ch: 2, cv: 1, t: 6, U0: 90 }]) { let threw = false; try { drainedClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
