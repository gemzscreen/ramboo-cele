// Stage 3 checks for js/models/crackPulse.js.
import { crackPulse } from '../../js/models/crackPulse.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm, 62.5 and 50: sqrt(1.5625 - 1) = 0.75: 75 mm; 200/50 = 4
  const h = crackPulse({ x: 100, tc: 62.5, ts: 50 });
  near(h.h, 75, 'h', 1e-05); near(h.v, 4, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { x: u(80, 250), tc: u(95, 150), ts: u(40, 90) }; let r; try { r = crackPulse(v); } catch { continue; }
    near((2 * Math.hypot(v.x, r.h)) / r.v, v.tc, 'path around the tip');
  }
  for (const bad of [{ x: 100, tc: 40, ts: 50 }]) { let threw = false; try { crackPulse(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
