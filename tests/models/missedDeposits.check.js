// Stage 3 checks for js/models/missedDeposits.js.
import { missedDeposits } from '../../js/models/missedDeposits.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 a year, 10%, 4 years, 2 and 3 missed: 1.331 + 1 = 2.331
  const h = missedDeposits({ A: 1, i: 10, n: 4, k: 2 });
  near(h.F0, 4.641, 'F0', 1e-05); near(h.F, 2.331, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(10, 100), i: u(3, 12), n: 10 + Math.floor(u(0, 10)), k: 2 + Math.floor(u(0, 6)) }; let r; try { r = missedDeposits(v); } catch { continue; }
    let b = 0; for (let y = 1; y <= v.n; y++) b = b * (1 + v.i / 100) + (y === v.k || y === v.k + 1 ? 0 : v.A); near(b, r.F, 'year by year');
  }
  for (const bad of [{ A: 1, i: 10, n: 4, k: 3 }]) { let threw = false; try { missedDeposits(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
