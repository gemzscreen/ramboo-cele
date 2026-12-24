// Stage 3 checks for js/models/dustShift.js.
import { dustShift } from '../../js/models/dustShift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12, 1 and 4 mg/m3: 8(3)/11 = 2.181818 h
  const h = dustShift({ c1: 12, c2: 1, L: 4 });
  near(h.t, 2.1818181818181817, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c1: u(8, 25), c2: u(0.5, 2), L: u(3, 6) }; let r; try { r = dustShift(v); } catch { continue; }
    near(v.c1 * r.t + v.c2 * (8 - r.t), 8 * v.L, 'dust of the shift');
  }
  for (const bad of [{ c1: 3, c2: 1, L: 4 }]) { let threw = false; try { dustShift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
