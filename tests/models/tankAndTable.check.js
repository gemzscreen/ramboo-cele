// Stage 3 checks for js/models/tankAndTable.js.
import { tankAndTable } from '../../js/models/tankAndTable.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 x 6 m, 3 m, base 0.3 and 0.4 m, 650 kN, table at 1 m: wall 1.7, base 0.3: 9.81(40.8 + 9.792) = 496.3075; soil 8.64(9.19(1.7) + 17) = 281.8627
  const h = tankAndTable({ B: 4, L: 6, H: 3, t: 0.3, p: 0.4, W: 650, g: 17, gs: 19, w: 1 });
  near(h.U, 496.30752, 'U', 1e-05); near(h.S, 281.86272, 'S', 1e-05); near(h.F, 1.8775913772170933, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(3, 8), L: u(4, 12), H: u(2.5, 5), t: u(0.2, 0.5), p: u(0, 1), W: u(200, 2500), g: u(15, 18), gs: u(18, 21), w: u(0, 6) }; let r; try { r = tankAndTable(v); } catch { continue; }
    if (tankAndTable({ ...v, w: v.w + 0.2 }).U > r.U + 1e-9) failures.push('lower water lifts less'); if (v.w >= v.H && r.F !== null) failures.push('dry tank'); if (r.F !== null) near(tankAndTable({ ...v, W: Math.max(r.need, 1) }).F >= 1 - 1e-9 ? 1 : 0, 1, 'weight needed');
  }
  for (const bad of [{ B: 4, L: 6, H: 3, t: 3.3, p: 0.4, W: 650, g: 17, gs: 19, w: 1 }]) { let threw = false; try { tankAndTable(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
