// Stage 3 checks for js/models/roofBeamLoads.js.
import { roofBeamLoads } from '../../js/models/roofBeamLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 8 m, 1.0, 0.8, 0.6, 1.9 kPa: 1.2 + 1.28 + 0.3 = 2.78, 5.56 kN/m; 44.48; 2(1.0) = 2
  const h = roofBeamLoads({ s: 2, L: 8, D: 1, Lr: 0.8, W: 0.6, U: 1.9 });
  near(h.w, 5.56, 'w', 1e-05); near(h.M, 44.48, 'M', 1e-05); near(h.up, 2, 'up', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(1.5, 4), L: u(4, 10), D: u(0.5, 1.5), Lr: u(0.6, 1), W: u(0.2, 2), U: u(1.5, 3) }; let r; try { r = roofBeamLoads(v); } catch { continue; }
    for (const c of [r.c1, r.c2, r.c3]) if (c * v.s > r.w + 1e-9) failures.push('a combination is larger than the governing one'); near(r.up + 0.9 * v.D * v.s, v.U * v.s, 'uplift');
  }
  for (const bad of [{ s: 0, L: 8, D: 1, Lr: 0.8, W: 0.6, U: 1.9 }]) { let threw = false; try { roofBeamLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
