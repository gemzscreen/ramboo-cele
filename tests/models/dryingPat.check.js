// Stage 3 checks for js/models/dryingPat.js.
import { dryingPat } from '../../js/models/dryingPat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 36 g and 24 g, 20.8 and 12.8 cm3: 50 percent; 50 - 33.3333 = 16.6667; 1.875; 24/8.8 = 2.72727
  const h = dryingPat({ M1: 36, M2: 24, V1: 20.8, V2: 12.8 });
  near(h.SL, 16.666666666666668, 'SL', 1e-05); near(h.SR, 1.875, 'SR', 1e-05); near(h.G, 2.727272727272727, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M1: u(34, 40), M2: u(22, 26), V1: u(19, 24), V2: u(11.5, 14) }; let r; try { r = dryingPat(v); } catch { continue; }
    near(1 / (1 / r.SR - r.SL / 100), r.G, 'G from the ratio and the limit'); near(v.V2 - r.Vs, (r.SL / 100) * v.M2, 'pores just full at the limit');
  }
  for (const bad of [{ M1: 24, M2: 36, V1: 20.8, V2: 12.8 }]) { let threw = false; try { dryingPat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
