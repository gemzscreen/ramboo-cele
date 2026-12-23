// Stage 3 checks for js/models/crackedSection.js.
import { crackedSection } from '../../js/models/crackedSection.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 560, d = 500, 1500 mm², n = 9, 28 MPa: Mcr = 3.2807316(15.68) = 51.441872; 150x² + 13500x = 6750000: x = 171.852484; Icr = 507.54335 + 1453.68404 = 1961.227384.
  const k = crackedSection({ b: 300, h: 560, d: 500, As: 1500, n: 9, fc: 28 });
  near(k.Mcr, 51.441872, 'Mcr'); near(k.kd, 171.852484, 'kd'); near(k.Icr, 1961.227384, 'Icr');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(200, 450), h: u(400, 750), As: u(600, 3500), n: u(7, 10), fc: u(21, 42) }; v.d = v.h - u(50, 80); const r = crackedSection(v);
    near((v.b * r.kd * r.kd) / 2, v.n * v.As * (v.d - r.kd), 'first moments');
    // Internal couple for a curvature of one: C times its arm is the stiffness.
    const C = (v.b * r.kd * r.kd) / 2; near((C * (v.d - r.kd / 3)) / 1e6, r.Icr, 'couple'); near(((r.Mcr * 1e6) / ((v.b * v.h * v.h) / 6)) ** 2, 0.62 ** 2 * v.fc, 'cracking stress');
  }
  for (const bad of [{ b: 300, h: 500, d: 560, As: 1500, n: 9, fc: 28 }]) { let threw = false; try { crackedSection(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
