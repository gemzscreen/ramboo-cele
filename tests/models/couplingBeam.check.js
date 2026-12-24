// Stage 3 checks for js/models/couplingBeam.js.
import { couplingBeam } from '../../js/models/couplingBeam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 over 800: sine 0.6, 36.87 degrees; 25 MPa, 400 by 800: 0.7055(5)(320) = 1128.8; 612 000/(1.7 x 400 x 0.6) = 1500
  const h = couplingBeam({ ln: 800, b: 400, h: 800, c: 100, Vu: 612, fc: 25, fy: 400 });
  near(h.q, 36.86989764584402, 'q', 1e-05); near(h.Vm, 1128.8, 'Vm', 1e-05); near(h.Avd, 1500, 'Avd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { ln: u(900, 2000), b: u(300, 500), h: u(600, 1100), c: u(80, 130), Vu: u(300, 1500), fc: u(25, 45), fy: 414 }; let r; try { r = couplingBeam(v); } catch { continue; }
    const T = (r.Avd * v.fy) / 1000; near(0.85 * 2 * T * r.sin, v.Vu, 'pull and push'); near(Math.tan((r.q * Math.PI) / 180) * v.ln + 2 * v.c, v.h, 'geometry');
  }
  for (const bad of [{ ln: 800, b: 400, h: 800, c: 400, Vu: 612, fc: 25, fy: 400 }]) { let threw = false; try { couplingBeam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
