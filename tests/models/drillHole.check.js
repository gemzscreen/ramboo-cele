// Stage 3 checks for js/models/drillHole.js.
import { drillHole } from '../../js/models/drillHole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3, 4, 5: h = 5: 45 degrees
  const h = drillHole({ E: 3, N: 4, z: 5 });
  near(h.h, 5, 'h', 1e-05); near(h.q, 45, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(5, 60), N: u(5, 60), z: u(5, 60) }; let r; try { r = drillHole(v); } catch { continue; }
    const s = (r.q * Math.PI) / 180; near(r.L * Math.sin(s), v.z, 'fall'); near(r.L * Math.cos(s), Math.sqrt(v.E ** 2 + v.N ** 2), 'level part');
  }
  for (const bad of [{ E: 3, N: 4, z: 0 }]) { let threw = false; try { drillHole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
