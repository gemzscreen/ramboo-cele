// Stage 3 checks for js/models/signFooting.js.
import { signFooting } from '../../js/models/signFooting.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 120 and 10 kN, 6 m, 2 x 1.5 m: 60; 2; 0.5 m; 240/(1.5(1.5)) = 106.6667
  const h = signFooting({ W: 120, H: 10, z: 6, B: 2, L: 1.5 });
  near(h.F, 2, 'F', 1e-05); near(h.e, 0.5, 'e', 1e-05); near(h.q, 106.66666666666667, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(60, 300), H: u(5, 30), z: u(3, 8), B: u(1.5, 3.5), L: u(1.2, 3) }; let r; try { r = signFooting(v); } catch { continue; }
    near((r.q * r.c * v.L) / 2, v.W, 'soil force'); near(v.B / 2 - r.c / 3, r.e, 'center of the triangle');
  }
  for (const bad of [{ W: 120, H: 2, z: 6, B: 2, L: 1.5 }]) { let threw = false; try { signFooting(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
