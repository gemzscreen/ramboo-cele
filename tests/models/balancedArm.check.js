// Stage 3 checks for js/models/balancedArm.js.
import { balancedArm } from '../../js/models/balancedArm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 400 x 600, 200 mm, 10 kN/m: 900 kN; 3.75 MPa; 90 kN m, 5 kN/m
  const h = balancedArm({ L: 6, b: 400, h: 600, e: 200, w: 10 });
  near(h.P, 900, 'P', 1e-05); near(h.f, 3.75, 'f', 1e-05); near(h.wl, 5, 'wl', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 9), b: u(250, 500), h: u(400, 900), e: u(80, 190), w: u(5, 25) }; let r; try { r = balancedArm(v); } catch { continue; }
    const Z = (v.b * v.h * v.h) / 6; const M = ((v.w + r.wl) * v.L * v.L) / 2; near((1000 * r.P) / (v.b * v.h) + (1000 * r.P * v.e) / Z - (1e6 * M) / Z, 0, 'top at the wall by the full formula', 1e-6);
  }
  for (const bad of [{ L: 6, b: 400, h: 600, e: 300, w: 10 }]) { let threw = false; try { balancedArm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
