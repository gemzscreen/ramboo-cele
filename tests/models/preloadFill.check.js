// Stage 3 checks for js/models/preloadFill.js.
import { preloadFill } from '../../js/models/preloadFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 0.30, 1.0, 80, 60, 40 kPa, 2: S1 = 900 log 1.75 = 218.734; S2 = 900 log 2.25 = 316.964; U = 69.0091; Tv = 0.389677; 12(0.389677)(9)/2 = 21.0426
  const h = preloadFill({ H: 6, Cc: 0.3, e0: 1, p0: 80, pf: 60, ps: 40, cv: 2 });
  near(h.S1, 218.73424381766498, 'S1', 1e-05); near(h.U, 69.0091177692824, 'U', 1e-05); near(h.t, 21.042651651934875, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 12), Cc: u(0.15, 0.6), e0: u(0.6, 1.6), p0: u(40, 150), pf: u(30, 120), ps: u(15, 90), cv: u(0.5, 6) }; let r; try { r = preloadFill(v); } catch { continue; }
    near(v.p0 * 10 ** (((r.U / 100) * r.S2 * (1 + v.e0)) / (1000 * v.Cc * v.H)), v.p0 + v.pf, 'stress back from the settlement');
  }
  for (const bad of [{ H: 0, Cc: 0.3, e0: 1, p0: 80, pf: 60, ps: 40, cv: 2 }]) { let threw = false; try { preloadFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
