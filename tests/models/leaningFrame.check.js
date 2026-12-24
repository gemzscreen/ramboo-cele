// Stage 3 checks for js/models/leaningFrame.js.
import { leaningFrame } from '../../js/models/leaningFrame.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m, I = 100, 400 and 500 kN: pi^2 (20 000)/100 = 1973.921; 2.193245; 2 x 1.5 = 3
  const h = leaningFrame({ h: 5, I: 100, P: 400, Q: 500 });
  near(h.Pc, 1973.9208802178716, 'Pc', 1e-05); near(h.F, 2.193245422464302, 'F', 1e-05); near(h.K, 3, 'K', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(3, 8), I: u(30, 400), P: u(100, 1500), Q: u(100, 3000) }; let r; try { r = leaningFrame(v); } catch { continue; }
    near((Math.PI ** 2 * 200 * v.I) / (r.K * v.h) ** 2 / v.P, r.F, 'the same safety by the longer effective length');
  }
  for (const bad of [{ h: 5, I: 100, P: 0, Q: 500 }]) { let threw = false; try { leaningFrame(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
