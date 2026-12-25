// Stage 3 checks for js/models/dampedForced.js.
import { dampedForced } from '../../js/models/dampedForced.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: q = 2: 1/root(9 + 1)
  const h = dampedForced({ w: 10, p: 20, z: 0.25, d: 1 });
  near(h.y, 0.31622776601683794, 'y', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { w: u(10, 100), p: u(10, 100), z: u(0.01, 0.3), d: u(1, 200) }; let r; try { r = dampedForced(v); } catch { continue; }
    used++;
    { const f = Math.atan2(2 * v.z * r.q, 1 - r.q * r.q); for (const s of [0.2, 1.1, 2.7]) { const y = r.y * Math.sin(s - f); const y1 = r.y * v.p * Math.cos(s - f); near(1 + (-v.p * v.p * y + 2 * v.z * v.w * y1 + v.w * v.w * y) / (v.w * v.w * v.d), 1 + Math.sin(s), 'the solution fits the equation'); } }
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ w: 0, p: 40, z: 0.1, d: 0.5 }]) { let threw = false; try { dampedForced(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
