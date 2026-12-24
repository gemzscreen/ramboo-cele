// Stage 3 checks for js/models/tiltedLevel.js.
import { tiltedLevel } from '../../js/models/tiltedLevel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 m, level 20 m from A, 0.1 mm per m, 0.4 m: a = 1.702, b = 1.306, rise 0.396, error -4 mm
  const h = tiltedLevel({ D: 80, x: 20, t: 0.1, d: 0.4 });
  near(h.a, 1.702, 'a', 1e-05); near(h.b, 1.306, 'b', 1e-05); near(h.rise, 0.396, 'rise', 1e-05); near(h.err, -4, 'err', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(40, 120), x: u(0, 40), t: u(-0.5, 0.5), d: u(-1, 1) }; let r; try { r = tiltedLevel(v); } catch { continue; }
    near(1000 * (r.rise - v.d), r.err, 'error'); near(tiltedLevel({ ...v, x: v.D / 2 }).rise, v.d, 'midway');
  }
  for (const bad of [{ D: 80, x: 90, t: 0.1, d: 0.4 }]) { let threw = false; try { tiltedLevel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
