// Stage 3 checks for js/models/surchargePreload.js.
import { surchargePreload } from '../../js/models/surchargePreload.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 0.36, 1.0, 60, 60, 60 kPa, 3: 0.30103(1.08)(1000) = 325.1124; log 2/log 3 = 63.092975; T 1.781 - 0.933 log 36.907025 = 0.31895..; t 12(9)/3 T
  const h = surchargePreload({ H: 6, Cc: 0.36, e0: 1, s0: 60, p: 60, x: 60, cv: 3 });
  near(h.S, 325.1124, 'S', 1e-4); near(h.U, 63.092975, 'U', 1e-4); near(h.T, 0.3189678, 'T', 1e-4);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 10), Cc: u(0.2, 0.6), e0: u(0.8, 1.6), s0: u(40, 120), p: u(30, 100), x: u(20, 80), cv: u(1, 6) }; let r; try { r = surchargePreload(v); } catch { continue; }
    // Average consolidation from the series, against the two fitted rules for T.
    let s = 0; for (let m = 0; m < 60; m++) { const M = ((2 * m + 1) * Math.PI) / 2; s += (2 / (M * M)) * Math.exp(-M * M * r.T); } if (Math.abs(100 * (1 - s) - r.U) > 0.4) failures.push('time factor'); near(((r.U / 100) * 1000 * v.Cc * v.H * Math.log10((v.s0 + v.p + v.x) / v.s0)) / (1 + v.e0), r.S, 'same settlement');
  }
  for (const bad of [{ H: 6, Cc: 0.36, e0: 1, s0: 60, p: 60, x: 0, cv: 3 }]) { let threw = false; try { surchargePreload(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
