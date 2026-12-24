// Stage 3 checks for js/models/midpointTank.js.
import { midpointTank } from '../../js/models/midpointTank.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: a = 2, b = 1, 1 m, 2.5 h: k1 = 1; halfway 2.25: k2 = 0.5; h = 2.25; Euler 3.5
  const h = midpointTank({ a: 2, b: 1, h0: 1, s: 2.5 });
  near(h.k2, 0.5, 'k2', 1e-05); near(h.h, 2.25, 'h', 1e-05); near(h.he, 3.5, 'he', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(1, 3), b: u(0.3, 0.9), h0: u(1, 4), s: u(0.1, 0.5) }; let r; try { r = midpointTank(v); } catch { continue; }
    let h = v.h0; const n = 2000; for (let i = 0; i < n; i++) h += ((v.a - v.b * Math.sqrt(h)) * v.s) / n; if (Math.abs(h - r.h) > Math.abs(h - r.he) + 1e-6) failures.push('better than Euler');
  }
  for (const bad of [{ a: 0, b: 1, h0: 1, s: 1 }]) { let threw = false; try { midpointTank(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
