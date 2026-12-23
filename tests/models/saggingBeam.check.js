// Stage 3 checks for js/models/saggingBeam.js.
import { saggingBeam } from '../../js/models/saggingBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, load at 4 m, 30 kN, 100: Pb(L2 - b2)^1.5/(9 sqrt3 L EI) = 30(2)(32^1.5)/(9(1.7320508)(6)(20000)) = 10861.160/1870614.8 = 5.8061979 mm; under the load Pa2b2/(3EIL) = 30(16)(4)/(360000) = 5.3333333 mm
  const h = saggingBeam({ L: 6, a: 4, P: 30, I: 100 });
  near(h.max, 5.8061979, 'max', 1e-5); near(h.under, 5.3333333, 'under', 1e-5); near(h.M, 40, 'M', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 10), a: u(0.5, 2.9), P: u(5, 100), I: u(20, 400) }; let r; try { r = saggingBeam(v); } catch { continue; }
    const N = 2000; const M = (x) => (x < v.a ? (v.P * r.b * x) / v.L : (v.P * v.a * (v.L - x)) / v.L); let s = 0; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * v.L) / N; const m = x < r.at ? (x * (v.L - r.at)) / v.L : (r.at * (v.L - x)) / v.L; s += (M(x) * m * v.L) / N; } near((s * 1000) / (200 * v.I), r.max, 'unit load', 1e-4); if (r.y(r.at + 0.05) > r.max || r.y(r.at - 0.05) > r.max) failures.push('not the largest');
  }
  for (const bad of [{ L: 6, a: 7, P: 30, I: 100 }]) { let threw = false; try { saggingBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
