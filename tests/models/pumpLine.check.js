// Stage 3 checks for js/models/pumpLine.js.
import { pumpLine } from '../../js/models/pumpLine.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m, 45 m, 10 kPa/m: 1080 + 1050 = 2.13 MPa
  const h = pumpLine({ L: 60, H: 45, f: 10 });
  near(h.P, 2.13, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 150), H: u(5, 120), f: u(4, 16) }; let r; try { r = pumpLine(v); } catch { continue; }
    near(1000 * r.P, v.f * v.L + (24 + v.f) * v.H, 'part by part');
  }
  for (const bad of [{ L: 60, H: 0, f: 10 }]) { let threw = false; try { pumpLine(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
