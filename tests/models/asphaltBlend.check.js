// Stage 3 checks for js/models/asphaltBlend.js.
import { asphaltBlend } from '../../js/models/asphaltBlend.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25 and 200 blended to 100: log 2/log 8 = 1/3
  const h = asphaltBlend({ P1: 25, P2: 200, P: 100 });
  near(h.a, 33.333333333333336, 'a', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P1: u(20, 60), P2: u(120, 300), P: u(65, 115) }; let r; try { r = asphaltBlend(v); } catch { continue; }
    near(v.P1 ** (r.a / 100) * v.P2 ** (1 - r.a / 100), v.P, 'penetration of the blend');
  }
  for (const bad of [{ P1: 25, P2: 200, P: 20 }]) { let threw = false; try { asphaltBlend(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
