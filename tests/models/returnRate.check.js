// Stage 3 checks for js/models/returnRate.js.
import { returnRate } from '../../js/models/returnRate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 379.07868, 100 a year, 5 years: factor 3.7907868 is that of 10 percent
  const h = returnRate({ P: 379.07868, A: 100, n: 5 });
  near(h.i, 10.0, 'i', 2e-6);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(300, 900), A: u(150, 300), n: Math.round(u(5, 12)) }; let r; try { r = returnRate(v); } catch { continue; }
    if (!(v.A * v.n > v.P)) continue; let s = 0; for (let j = 1; j <= v.n; j++) s += v.A / (1 + r.i / 100) ** j; near(s, v.P, 'present worth of the savings', 1e-7);
  }
  for (const bad of [{ P: 600, A: 100, n: 5 }]) { let threw = false; try { returnRate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
