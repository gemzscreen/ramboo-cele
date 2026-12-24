// Stage 3 checks for js/models/dikeChoice.js.
import { dikeChoice } from '../../js/models/dikeChoice.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 0.3 million, 8%, 25 years: 0.0936788: 2.173576; 0.1 - 0.02 = 0.08: 27.1697
  const h = dikeChoice({ C: 20, m: 0.3, i: 8, n: 25, T1: 10, T2: 50 });
  near(h.A, 2.173575581039362, 'A', 1e-05); near(h.D, 27.169694762992023, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(5, 60), m: u(0.1, 1), i: u(4, 14), n: u(15, 50), T1: u(5, 20), T2: u(25, 100) }; let r; try { r = dikeChoice(v); } catch { continue; }
    let w = 0; for (let j = 1; j <= Math.round(v.n); j++) w += (1 + v.i / 100) ** -j; if (Math.round(v.n) === v.n) near((r.A - v.m) * w, v.C, 'present worth'); near(r.D / v.T1 - r.D / v.T2, r.A, 'saved each year');
  }
  for (const bad of [{ C: 20, m: 0.3, i: 8, n: 25, T1: 50, T2: 10 }]) { let threw = false; try { dikeChoice(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
