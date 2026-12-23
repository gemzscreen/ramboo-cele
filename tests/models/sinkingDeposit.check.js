// Stage 3 checks for js/models/sinkingDeposit.js.
import { sinkingDeposit } from '../../js/models/sinkingDeposit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 900 thousand needed, 8%, 5 years: 900000(0.02)/(1.02^20 - 1) = 37041.0463
  const h = sinkingDeposit({ C: 1000, S: 100, r: 8, n: 5 });
  near(h.dep, 37041.0463, 'dep', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(500, 5000), S: u(10, 400), r: u(2, 16), n: 2 + Math.floor(10 * rng()) }; let r; try { r = sinkingDeposit(v); } catch { continue; }
    let b = 0; for (let k = 0; k < r.N; k++) b = b * (1 + r.i) + r.dep; near(b, r.need, 'fund at the end');
  }
  for (const bad of [{ C: 100, S: 100, r: 8, n: 5 }]) { let threw = false; try { sinkingDeposit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
