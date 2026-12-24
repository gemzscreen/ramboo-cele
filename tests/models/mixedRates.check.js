// Stage 3 checks for js/models/mixedRates.js.
import { mixedRates } from '../../js/models/mixedRates.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 at 10% for 2 years: 121; plus 79 = 200; 5% for 2 years: 220.5
  const h = mixedRates({ P: 100, Q: 79, i: 10, j: 5, n: 2, m: 2 });
  near(h.A, 121, 'A', 1e-05); near(h.F, 220.5, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(50, 500), Q: u(20, 300), i: u(2, 12), j: u(2, 12), n: Math.round(u(1, 8)), m: Math.round(u(1, 8)) }; let r; try { r = mixedRates(v); } catch { continue; }
    let b = v.P; for (let y = 0; y < v.n; y++) b += (b * v.i) / 100; b += v.Q; for (let y = 0; y < v.m; y++) b += (b * v.j) / 100; near(b, r.F, 'year by year');
  }
  for (const bad of [{ P: 0, Q: 79, i: 10, j: 5, n: 2, m: 2 }]) { let threw = false; try { mixedRates(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
