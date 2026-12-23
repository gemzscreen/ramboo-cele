// Stage 3 checks for js/models/closurePrecision.js.
import { closurePrecision } from '../../js/models/closurePrecision.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.12, 0.16 on 800 m: 0.2; 4000
  const h = closurePrecision({ lat: 0.12, dep: 0.16, P: 800 });
  near(h.e, 0.2, 'e', 1e-05); near(h.N, 4000, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { lat: u(0.02, 0.3), dep: u(0.02, 0.3), P: u(300, 2000) }; let r; try { r = closurePrecision(v); } catch { continue; }
    near(r.e ** 2, v.lat ** 2 + v.dep ** 2, 'right triangle');
  }
  for (const bad of [{ lat: 0.12, dep: 0, P: 800 }]) { let threw = false; try { closurePrecision(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
