// Stage 3 checks for js/models/siphonFlow.js.
import { siphonFlow } from '../../js/models/siphonFlow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150 mm, 1.5 and 4 m, 1.5 and 3.5: v = sqrt(17.44) = 4.1761226; Q = 73.798178; vac = 9.81(1.5 + 2.5(0.888888889)) = 36.515
  const h = siphonFlow({ d: 150, h1: 1.5, h2: 4, k1: 1.5, k2: 3.5 });
  near(h.v, 4.1761226, 'v', 1e-05); near(h.Q, 73.798178, 'Q', 1e-05); near(h.vac, 36.515, 'vac', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(50, 300), h1: u(0.5, 2.5), h2: u(1, 5), k1: u(0.5, 2), k2: u(2.5, 6) }; let r; try { r = siphonFlow(v); } catch { continue; }
    // Energy from the summit down to the outlet.
    near(v.h1 + v.h2 - r.vac / 9.81, (v.k2 - v.k1) * r.head, 'summit to outlet');
  }
  for (const bad of [{ d: 150, h1: 1.5, h2: 4, k1: 3.5, k2: 1.5 }]) { let threw = false; try { siphonFlow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
