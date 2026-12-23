// Stage 3 checks for js/models/tubeSample.js.
import { tubeSample } from '../../js/models/tubeSample.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 950 cm³, 1790 and 1500 g, 2.68: 19.3333333%; Vs = 559.701493, e = 0.697333333; 290/390.298507 = 74.3021033%
  const h = tubeSample({ V: 950, M: 1790, Md: 1500, Gs: 2.68 });
  near(h.w, 19.3333333, 'w', 1e-05); near(h.e, 0.697333333, 'e', 1e-05); near(h.S, 74.3021033, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(930, 1000), M: u(1700, 1800), Md: u(1480, 1600), Gs: u(2.6, 2.78) }; let r; try { r = tubeSample(v); } catch { continue; }
    near(r.S * r.e, r.w * v.Gs, 'Se = wGs'); near((v.Gs * (1 + r.w / 100)) / (1 + r.e), v.M / v.V, 'bulk density');
  }
  for (const bad of [{ V: 950, M: 1400, Md: 1500, Gs: 2.68 }]) { let threw = false; try { tubeSample(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
