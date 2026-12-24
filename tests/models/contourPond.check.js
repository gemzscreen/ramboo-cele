// Stage 3 checks for js/models/contourPond.js.
import { contourPond } from '../../js/models/contourPond.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100, 200, 300, 400 at 2 m: 2(50 + 500 + 200) = 1500
  const h = contourPond({ A0: 100, A1: 200, A2: 300, A3: 400, c: 2 });
  near(h.V, 1500, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A0: u(500, 2000), A1: u(2100, 4000), A2: u(4100, 7000), A3: u(7100, 12000), c: u(1, 3) }; let r; try { r = contourPond(v); } catch { continue; }
    near((v.c * (v.A0 + v.A1)) / 2 + (v.c * (v.A1 + v.A2)) / 2 + (v.c * (v.A2 + v.A3)) / 2, r.V, 'three layers');
  }
  for (const bad of [{ A0: 300, A1: 200, A2: 300, A3: 400, c: 2 }]) { let threw = false; try { contourPond(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
