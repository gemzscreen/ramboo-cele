// Stage 3 checks for js/models/shaftWires.js.
import { shaftWires } from '../../js/models/shaftWires.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 1 mm, 1.2 km: 1.41421/4000 x 1 200 000 = 424.264
  const h = shaftWires({ D: 4, e: 1, L: 1.2 });
  near(h.s, 424.26406871192853, 's', 1e-05); near(h.a, 72.9256216087256, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(2, 7), e: u(0.2, 3), L: u(0.3, 4) }; let r; try { r = shaftWires(v); } catch { continue; }
    near((r.s * v.D) / (1000 * v.L), Math.hypot(v.e, v.e), 'two equal errors');
  }
  for (const bad of [{ D: 0, e: 1, L: 1.2 }]) { let threw = false; try { shaftWires(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
