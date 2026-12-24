// Stage 3 checks for js/models/workLamp.js.
import { workLamp } from '../../js/models/workLamp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 15000 cd, 6 and 4.5 m: s = 7.5; 90000/421.875 = 213.3333 lux
  const h = workLamp({ I: 15000, h: 6, d: 4.5 });
  near(h.s, 7.5, 's', 1e-05); near(h.E, 213.33333333333334, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { I: u(3000, 40000), h: u(3, 12), d: u(1, 12) }; let r; try { r = workLamp(v); } catch { continue; }
    near(r.E, ((v.I / (v.h * v.h)) * (v.h / r.s) ** 3), 'light straight below times the cube of the cosine');
  }
  for (const bad of [{ I: 15000, h: 0, d: 4.5 }]) { let threw = false; try { workLamp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
