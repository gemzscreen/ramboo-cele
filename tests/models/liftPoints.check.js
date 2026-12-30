// Stage 3 checks for js/models/liftPoints.js.
import { liftPoints } from '../../js/models/liftPoints.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, 1.5 m, 5 kN/m: 5.625; 90 - 45 = 45; 12(0.207107) = 2.48528
  const h = liftPoints({ L: 12, a: 1.5, w: 5 });
  near(h.S, 5.625, 'S', 1e-05); near(h.C, 45, 'C', 1e-05); near(h.b, 2.485281374238571, 'b', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 25), a: u(0.3, 1.4), w: u(2, 20) }; let r; try { r = liftPoints(v); } catch { continue; }
    near(r.S + r.C, (v.w * (v.L - 2 * v.a) ** 2) / 8, 'parabola between the slings'); near((v.w * v.L ** 2) / 8 - (v.w * v.L * r.b) / 2, r.E, 'equal moments');
  }
  for (const bad of [{ L: 12, a: 4, w: 5 }]) { let threw = false; try { liftPoints(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
