// Stage 3 checks for js/models/sheetPileHeave.js.
import { sheetPileHeave } from '../../js/models/sheetPileHeave.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 4 m, 36 percent, 19.81, 2.5, 18: U = 9.81(2.16)(2) = 42.3792; W = 10(8) = 80; 1.887719; (105.948 - 80)/36 = 0.7207778
  const h = sheetPileHeave({ H: 6, D: 4, m: 36, gs: 19.81, F: 2.5, gf: 18 });
  near(h.U, 42.3792, 'U', 1e-05); near(h.W, 80, 'W', 1e-05); near(h.FS, 1.887719, 'FS', 1e-05); near(h.t, 0.7207778, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 8), D: u(2, 6), m: u(25, 45), gs: u(18, 21), F: u(2, 3), gf: u(16, 20) }; let r; try { r = sheetPileHeave(v); } catch { continue; }
    near((r.W + (v.gf * r.t * v.D) / 2) / r.U, v.F, 'gravel gives the factor'); near(((v.gs - 9.81) / 9.81) / (((v.m / 100) * v.H) / v.D), r.FS, 'critical over mean gradient');
  }
  for (const bad of [{ H: 6, D: 4, m: 36, gs: 9, F: 2.5, gf: 18 }]) { let threw = false; try { sheetPileHeave(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
