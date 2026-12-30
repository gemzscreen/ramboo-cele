// Stage 3 checks for js/models/giftFund.js.
import { giftFund } from '../../js/models/giftFund.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240, 4 years, 6%: 4000; 4000/1.191016 = 3358.48
  const h = giftFund({ A: 240, k: 4, i: 6 });
  near(h.F, 4000, 'F', 1e-05); near(h.P, 3358.4771321292073, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 900), k: u(1, 10), i: u(3, 12) }; let r; try { r = giftFund(v); } catch { continue; }
    let s = 0; for (let j = 0; j < 3000; j++) s += v.A / (1 + v.i / 100) ** (v.k + j); near(s, r.P, 'payment by payment', 1e-6);
  }
  for (const bad of [{ A: 240, k: 4, i: 0 }]) { let threw = false; try { giftFund(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
