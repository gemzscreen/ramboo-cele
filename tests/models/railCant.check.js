// Stage 3 checks for js/models/railCant.js.
import { railCant } from '../../js/models/railCant.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 km/h = 25 m/s, 500 m, 1500 mm: 1500(625)/4905 = 191.1315; less 75 = 116.1315
  const h = railCant({ V: 90, R: 500, G: 1500, D: 75 });
  near(h.E, 191.131498470948, 'E', 1e-05); near(h.e, 116.131498470948, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(80, 120), R: u(300, 700), G: u(1100, 1500), D: u(20, 60) }; let r; try { r = railCant(v); } catch { continue; }
    const a = Math.atan(r.E / v.G); near(Math.tan(a) * 9.81 * v.R, r.v ** 2, 'force square to the track');
  }
  for (const bad of [{ V: 20, R: 500, G: 1500, D: 75 }]) { let threw = false; try { railCant(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
