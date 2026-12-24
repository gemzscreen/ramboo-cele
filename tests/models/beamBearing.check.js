// Stage 3 checks for js/models/beamBearing.js.
import { beamBearing } from '../../js/models/beamBearing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 kN, 200 x 150, 30, 21: 10 MPa; 348.075 kN; 70 sqrt(20/223.2) = 20.95393 mm
  const h = beamBearing({ R: 300, B: 200, N: 150, k: 30, fc: 21 });
  near(h.p, 10, 'p', 1e-05); near(h.C, 348.075, 'C', 1e-05); near(h.t, 20.953951903123738, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(80, 600), B: u(150, 300), N: u(100, 250), k: u(20, 40), fc: u(17, 28) }; let r; try { r = beamBearing(v); } catch { continue; }
    near((0.9 * 248 * r.t * r.t) / 4, (r.p * r.n * r.n) / 2, 'moment in 1 mm of the plate');
  }
  for (const bad of [{ R: 300, B: 50, N: 150, k: 30, fc: 21 }]) { let threw = false; try { beamBearing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
