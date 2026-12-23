// Stage 3 checks for js/models/lateWork.js.
import { lateWork } from '../../js/models/lateWork.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 million, 80 percent, 30 days, 0.1: 10 million left; 10 thousand a day; 300
  const h = lateWork({ C: 50, done: 80, n: 30, r: 0.1 });
  near(h.D, 300, 'D', 1e-05); near(h.day, 10, 'day', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(5, 200), done: u(40, 98), n: u(5, 90), r: u(0.05, 0.2) }; let r; try { r = lateWork(v); } catch { continue; }
    near((r.D * 1000) / (r.left * 1e6), (v.n * v.r) / 100, 'share of the undone part');
  }
  for (const bad of [{ C: 50, done: 100, n: 30, r: 0.1 }]) { let threw = false; try { lateWork(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
