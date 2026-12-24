// Stage 3 checks for js/models/siphonHill.js.
import { siphonFlow } from '../../js/models/siphonFlow.js';
import { siphonHill } from '../../js/models/siphonHill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 160 mm: friction 2.5 + 2.5; h = 3.25 m: V^2/2g = 0.5 m, V = 3.132092 m/s; summit 2 m up: 2 + 4(0.5) = 4 m; highest 6 m
  const h = siphonHill({ z: 2, h: 3.25, D: 160 });
  near(h.V, 3.132091952673165, 'V', 1e-05); near(h.p, 4, 'p', 1e-05); near(h.zm, 6, 'zm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(0.5, 6), h: u(0.5, 3), D: u(50, 300) }; let r; try { r = siphonHill(v); } catch { continue; }
    const o = siphonFlow({ d: v.D, h1: v.z, h2: v.h, k1: 0.5 + 400 / v.D, k2: 0.5 + 800 / v.D }); near(o.Q, r.Q, 'flow'); near(o.vac / 9.81, r.p, 'pressure');
  }
  for (const bad of [{ z: 2, h: 0, D: 160 }]) { let threw = false; try { siphonHill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
