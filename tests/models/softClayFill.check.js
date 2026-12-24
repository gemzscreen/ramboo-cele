// Stage 3 checks for js/models/softClayFill.js.
import { softClayFill } from '../../js/models/softClayFill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 16.8, 4 m, 40, 19, 1.5: p = 27.96; 0.258; c = 7.21368; 37.078315/28.5 = 1.300994
  const h = softClayFill({ G: 16.8, z: 4, PI: 40, gf: 19, FS: 1.5 });
  near(h.p, 27.96, 'p', 1e-05); near(h.c, 7.21368, 'c', 1e-05); near(h.h, 1.3009935157894736, 'h', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { G: u(15, 19), z: u(2, 8), PI: u(15, 80), gf: u(17, 21), FS: u(1.3, 3) }; let r; try { r = softClayFill(v); } catch { continue; }
    near((r.h * v.gf * v.FS) / 5.14, r.c, 'fill back to strength'); near(r.c / r.p - 0.0037 * v.PI, 0.11, 'ratio');
  }
  for (const bad of [{ G: 9, z: 4, PI: 40, gf: 19, FS: 1.5 }]) { let threw = false; try { softClayFill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
