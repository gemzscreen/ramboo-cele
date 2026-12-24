// Stage 3 checks for js/models/soilBlend.js.
import { soilBlend } from '../../js/models/soilBlend.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 95 and 28, 40 and 4, 12%, 600 t: 8/24 = 33.3333%; 58.3333%; 400 t
  const h = soilBlend({ a4: 95, a200: 28, b4: 40, b200: 4, t: 12, M: 600 });
  near(h.x, 33.333333333333336, 'x', 1e-05); near(h.p4, 58.333333333333336, 'p4', 1e-05); near(h.mB, 400, 'mB', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a4: u(80, 100), a200: u(20, 45), b4: u(25, 60), b200: u(1, 6), t: u(7, 15), M: u(100, 2000) }; let r; try { r = soilBlend(v); } catch { continue; }
    near((v.M - r.mB) * v.a200 + r.mB * v.b200, v.M * v.t, 'fines in the blend'); near((v.M - r.mB) * v.a4 + r.mB * v.b4, v.M * r.p4, 'No. 4 in the blend');
  }
  for (const bad of [{ a4: 95, a200: 28, b4: 40, b200: 4, t: 32, M: 600 }]) { let threw = false; try { soilBlend(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
