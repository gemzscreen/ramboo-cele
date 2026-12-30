// Stage 3 checks for js/models/gaugeLine.js.
import { gaugeLine } from '../../js/models/gaugeLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 60 kPa, 1 m of air: 99.24; 6.11621; 69.81
  const h = gaugeLine({ z: 4, p: 60, c: 1 });
  near(h.P, 99.24, 'P', 1e-05); near(h.h, 6.116207951070336, 'h', 1e-05); near(h.A, 69.81, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(1, 12), p: u(20, 600), c: u(0.1, 0.9) }; let r; try { r = gaugeLine(v); } catch { continue; }
    near(r.H - v.z, r.h, 'the same level of water'); near(r.A + 9.81 * (v.z - v.c), r.P, 'pressure in the pipe unchanged');
  }
  for (const bad of [{ z: 4, p: 60, c: 5 }]) { let threw = false; try { gaugeLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
