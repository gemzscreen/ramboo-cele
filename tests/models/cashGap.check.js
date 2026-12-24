// Stage 3 checks for js/models/cashGap.js.
import { cashGap } from '../../js/models/cashGap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 million, 20%, 10%: bill 12, payment 10.8; 4 months: 40 - 21.6 = 18.4; after the payment 7.6
  const h = cashGap({ C: 10, m: 20, h: 10, n: 4 });
  near(h.G, 18.4, 'G', 1e-05); near(h.G1, 7.6, 'G1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(2, 20), m: u(5, 20), h: u(5, 10), n: 3 + Math.floor(u(0, 6)) }; let r; try { r = cashGap(v); } catch { continue; }
    let x = 0; let before = 0; for (let i = 1; i <= v.n; i++) { x -= v.C; before = x; if (i > 1) x += r.r; } near(-before, r.G, 'month by month'); near(-x, r.G1, 'after the payment');
  }
  for (const bad of [{ C: 0, m: 20, h: 10, n: 4 }]) { let threw = false; try { cashGap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
