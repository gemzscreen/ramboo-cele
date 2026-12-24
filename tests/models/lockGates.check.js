// Stage 3 checks for js/models/lockGates.js.
import { lockGates } from '../../js/models/lockGates.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, 20 deg, 6 and 3 m: L 6.385067; 4.905(6.385067)(27) = 845.606; 189/81 = 2.333333; 845.606/0.684040 = 1236.19
  const h = lockGates({ B: 12, th: 20, H: 6, h: 3 });
  near(h.F, 845.6062997870845, 'F', 1e-05); near(h.y, 2.3333333333333335, 'y', 1e-05); near(h.N, 1236.193710061552, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(5, 20), th: u(15, 35), H: u(5, 9), h: u(1, 4) }; let r; try { r = lockGates(v); } catch { continue; }
    near((r.F * r.y) / r.L, 1.635 * (v.H ** 3 - v.h ** 3), 'moment about the floor'); const f = (v.th * Math.PI) / 180; near(2 * r.N * Math.sin(f), r.F, 'forces square to the leaf');
  }
  for (const bad of [{ B: 12, th: 20, H: 3, h: 6 }]) { let threw = false; try { lockGates(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
