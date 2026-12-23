// Stage 3 checks for js/models/sinkingFundBook.js.
import { sinkingFundBook } from '../../js/models/sinkingFundBook.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500, 50, 10, 4, 8%: 450(0.08)/1.158925 = 31.0632699; 4.506112(31.0632699) = 139.974573; 360.025427
  const h = sinkingFundBook({ C: 500, S: 50, n: 10, k: 4, i: 8 });
  near(h.d, 31.0632699, 'd', 1e-05); near(h.B, 360.025427, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(200, 900), S: u(10, 90), n: Math.round(u(6, 15)), k: Math.round(u(2, 5)), i: u(4, 12) }; let r; try { r = sinkingFundBook(v); } catch { continue; }
    let f = 0; for (let y = 1; y <= v.n; y++) { f = f * (1 + v.i / 100) + r.d; if (y === v.k) near(f, r.D, 'fund'); } near(f, v.C - v.S, 'whole fund');
  }
  for (const bad of [{ C: 500, S: 600, n: 10, k: 4, i: 8 }]) { let threw = false; try { sinkingFundBook(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
