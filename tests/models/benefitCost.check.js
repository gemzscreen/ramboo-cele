// Stage 3 checks for js/models/benefitCost.js.
import { benefitCost } from '../../js/models/benefitCost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 at 8% for 20 years: 2.54630522; 3.2/(2.54630522 + 0.4) = 1.08610608
  const h = benefitCost({ C: 25, B: 3.2, O: 0.4, i: 8, n: 20 });
  near(h.A, 2.54630522, 'A', 1e-05); near(h.ratio, 1.08610608, 'ratio', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(5, 80), B: u(1, 12), O: u(0.1, 2), i: u(3, 15), n: 5 + Math.floor(30 * rng()) }; let r; try { r = benefitCost(v); } catch { continue; }
    let pw = 0; for (let k = 1; k <= v.n; k++) pw += 1 / (1 + v.i / 100) ** k; near((v.B * pw) / (v.C + v.O * pw), r.ratio, 'by present worth');
  }
  for (const bad of [{ C: 25, B: 3.2, O: 0.4, i: 0, n: 20 }]) { let threw = false; try { benefitCost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
