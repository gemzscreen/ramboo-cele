// Stage 3 checks for js/models/runwayBeam.js.
import { runwayBeam } from '../../js/models/runwayBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 3.2 m, 100 kN: 100(6.4)^2/16 = 256; V = 160; side 8 kN: 20.48; Sx 2000, Sy 400: 128 + 102.4 = 230.4
  const h = runwayBeam({ L: 8, s: 3.2, P: 100, H: 8, Sx: 2000, Sy: 400 });
  near(h.M, 256, 'M', 1e-05); near(h.V, 160, 'V', 1e-05); near(h.f, 230.4, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 10), s: u(1.8, 3.4), P: u(30, 120), H: u(2, 10), Sx: u(1200, 3500), Sy: u(200, 600) }; let r; try { r = runwayBeam(v); } catch { continue; }
    let m = 0; for (let i = 0; i <= 4000; i++) { const x = ((v.L - v.s) * i) / 4000; const R = (v.P * (2 * (v.L - x) - v.s)) / v.L; m = Math.max(m, R * x, R * (x + v.s) - v.P * v.s); } near(m, r.M, 'moving the wheels', 1e-5);
  }
  for (const bad of [{ L: 5, s: 3.2, P: 100, H: 8, Sx: 2000, Sy: 400 }]) { let threw = false; try { runwayBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
