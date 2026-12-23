// Stage 3 checks for js/models/cutBars.js.
import { cutBars } from '../../js/models/cutBars.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9 m, 2.4 m, 100 pieces: 3, 34; 240/306, 21.5686 percent
  const h = cutBars({ S: 9, c: 2.4, n: 100 });
  near(h.each, 3, 'each', 1e-05); near(h.N, 34, 'N', 1e-05); near(h.waste, 21.568627450980394, 'waste', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { S: u(6, 12), c: u(1.2, 3.8), n: Math.round(u(40, 300)) }; let r; try { r = cutBars(v); } catch { continue; }
    if (r.each * v.c > v.S + 1e-6 || (r.each + 1) * v.c <= v.S - 1e-6 || r.each * r.N < v.n || r.each * (r.N - 1) >= v.n) failures.push('not the least number of bars');
  }
  for (const bad of [{ S: 9, c: 10, n: 100 }]) { let threw = false; try { cutBars(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
