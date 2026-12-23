// Stage 3 checks for js/models/growingPayments.js.
import { growingPayments } from '../../js/models/growingPayments.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100000, 5, 10, 10: (1.05/1.1)^10 = 0.62802..; 743,955
  const h = growingPayments({ A: 100000, g: 5, i: 10, n: 10 });
  near(h.P, 743981.7, 'P', 1e-4); near(h.last, 155132.8, 'last', 1e-4);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(20000, 500000), g: u(1, 7), i: u(8, 16), n: Math.round(u(4, 15)) }; let r; try { r = growingPayments(v); } catch { continue; }
    let s = 0; for (let j = 1; j <= v.n; j++) s += (v.A * (1 + v.g / 100) ** (j - 1)) / (1 + v.i / 100) ** j; near(s, r.P, 'year by year');
  }
  for (const bad of [{ A: 100000, g: 10, i: 10, n: 10 }]) { let threw = false; try { growingPayments(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
