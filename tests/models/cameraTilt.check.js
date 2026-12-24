// Stage 3 checks for js/models/cameraTilt.js.
import { cameraTilt } from '../../js/models/cameraTilt.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 m, 2 m/s, 40 m: 60/2500 = 0.024 rad/s = 1.375099 deg/s; 80/50 = 1.6
  const h = cameraTilt({ d: 30, v: 2, h: 40 });
  near(h.w, 1.3750987083139758, 'w', 1e-05); near(h.s, 1.6, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(10, 60), v: u(0.5, 4), h: u(5, 80) }; let r; try { r = cameraTilt(v); } catch { continue; }
    const at = (t) => cameraTilt({ ...v, h: v.h + v.v * t }); near((at(1e-4).th - at(-1e-4).th) / 2e-4, r.w, 'slope of the angle', 1e-4); near((Math.sqrt(at(1e-4).R) - Math.sqrt(at(-1e-4).R)) / 2e-4, r.s, 'slope of the distance', 1e-4);
  }
  for (const bad of [{ d: 0, v: 2, h: 40 }]) { let threw = false; try { cameraTilt(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
