// Stage 3 checks for js/models/slenderLimit.js.
import { slenderLimit } from '../../js/models/slenderLimit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 mm, 0.9, 1800 kN, 40 and 80 kN.m: 28; lu = 28(120)/0.9 = 3733.33 mm; e 27; 48.6
  const h = slenderLimit({ h: 400, k: 0.9, Pu: 1800, M1: 40, M2: 80 });
  near(h.limit, 28, 'limit', 1e-05); near(h.lu, 3.73333333, 'lu', 1e-05); near(h.Mmin, 48.6, 'Mmin', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(300, 700), k: u(0.7, 1), Pu: u(500, 4000), M1: u(10, 60), M2: u(60, 200) }; let r; try { r = slenderLimit(v); } catch { continue; }
    near((v.k * r.lu * 1000) / (0.3 * v.h), r.limit, 'slenderness at that length'); if (r.limit < 22 || r.limit > 34) failures.push('limit out of range');
  }
  for (const bad of [{ h: 400, k: 0.9, Pu: 1800, M1: 90, M2: 80 }]) { let threw = false; try { slenderLimit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
