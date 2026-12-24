// Stage 3 checks for js/models/buildingGap.js.
import { buildingGap } from '../../js/models/buildingGap.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: R 8 and 5: 0.7(8)(50) = 280, 0.7(5)(60) = 210: gap 350; 3.5 m: 70/5.6 = 12.5
  const h = buildingGap({ s1: 50, s2: 60, R1: 8, R2: 5, H: 3.5 });
  near(h.m1, 280, 'm1', 1e-05); near(h.gap, 350, 'gap', 1e-05); near(h.ds, 12.5, 'ds', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s1: u(20, 60), s2: u(10, 60), R1: u(4, 8.5), R2: u(4, 8.5), H: u(3, 4.5) }; let r; try { r = buildingGap(v); } catch { continue; }
    near(buildingGap({ ...v, s1: r.ds }).m1, 20 * v.H, 'drift limit'); if (r.gap >= r.m1 + r.m2 || r.gap <= Math.max(r.m1, r.m2)) failures.push('gap out of bounds');
  }
  for (const bad of [{ s1: 50, s2: 60, R1: 0, R2: 5, H: 3.5 }]) { let threw = false; try { buildingGap(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
