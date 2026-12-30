// Stage 3 checks for js/models/slabPunch.js.
import { slabPunch } from '../../js/models/slabPunch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 5 m, 400 and 160 mm, 25 MPa, 14 kPa: 2240 mm; 24.6864 m2; 345.610; 0.75(1.65)(2240)(160)/1000 = 443.52; 17.9662
  const h = slabPunch({ L: 5, c: 400, d: 160, fc: 25, q: 14 });
  near(h.V, 345.6096, 'V', 1e-05); near(h.R, 443.52, 'R', 1e-05); near(h.qm, 17.966167606455375, 'qm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 7), c: u(300, 600), d: u(120, 260), fc: u(21, 42), q: u(8, 20) }; let r; try { r = slabPunch(v); } catch { continue; }
    near(r.V / r.R, v.q / r.qm, 'load and strength in one ratio'); near((r.V * 1000) / (r.b0 * v.d) / (0.75 * r.vc), r.V / r.R, 'stresses');
  }
  for (const bad of [{ L: 5, c: 400, d: 0, fc: 25, q: 14 }]) { let threw = false; try { slabPunch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
