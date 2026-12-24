// Stage 3 checks for js/models/shakenSlope.js.
import { shakenSlope } from '../../js/models/shakenSlope.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 and 25 degrees, 6 kPa, 18 kN/m3, 4 m, 0.15: 0.08868146 + 0.4381854 = 0.5268669 over 0.3420201 = 1.540456; (0.5268669 - 0.0239226)/(0.4829740) = 1.041349
  const h = shakenSlope({ b: 20, q: 25, c: 6, g: 18, H: 4, k: 0.15 });
  near(h.F0, 1.5404570657763592, 'F0', 1e-05); near(h.F, 1.0413486371150802, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(8, 28), q: u(20, 36), c: u(2, 15), g: u(16, 20), H: u(2, 8), k: u(0.05, 0.3) }; let r; try { r = shakenSlope(v); } catch { continue; }
    if (r.ky > 0) near(shakenSlope({ ...v, k: r.ky }).F, 1, 'a slide starts'); near(r.F0, v.c / (v.g * v.H * Math.cos((v.b * Math.PI) / 180) * Math.sin((v.b * Math.PI) / 180)) + Math.tan((v.q * Math.PI) / 180) / Math.tan((v.b * Math.PI) / 180), 'the usual formula');
  }
  for (const bad of [{ b: 0, q: 25, c: 6, g: 18, H: 4, k: 0.15 }]) { let threw = false; try { shakenSlope(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
