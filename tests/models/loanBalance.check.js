// Stage 3 checks for js/models/loanBalance.js.
import { loanBalance } from '../../js/models/loanBalance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 at 12% for 10 years: 1.01^120 = 3.30038689; A = 10/(1 - 0.302994780) = 14.3470948; after 5 years 1434.70948(1 - 0.550449616) = 644.97410
  const h = loanBalance({ P: 1000, r: 12, n: 10, t: 5 });
  near(h.A, 14.3470948, 'A', 1e-05); near(h.left, 644.9741, 'left', 1e-05); near(h.total, 721.65138, 'total', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 5000), r: u(3, 24), n: 1 + Math.floor(rng() * 25), t: Math.floor(rng() * 2) }; let r; try { r = loanBalance(v); } catch { continue; }
    // Month by month.
    let b = v.P; let paid = 0; for (let k = 0; k < 12 * v.t; k++) { const q = b * r.i; paid += q; b -= r.A - q; } near(b, r.left, 'balance', 1e-6); near(paid, r.interest, 'interest', 1e-6); near(r.at(v.n) + 1, 1, 'nothing left at the end');
  }
  for (const bad of [{ P: 1000, r: 12, n: 10, t: 11 }]) { let threw = false; try { loanBalance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
