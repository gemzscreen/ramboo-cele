// Stage 3 checks for js/models/beamSpacing.js.
import { beamSpacing } from '../../js/models/beamSpacing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, 1000, 200, 4 and 3 kPa: 310.5; 2484/(9.6 x 64) = 4.04297; 15 360 000/2 764 800 = 5.55556
  const h = beamSpacing({ L: 8, Z: 1000, I: 200, D: 4, W: 3 });
  near(h.M, 310.5, 'M', 1e-05); near(h.s, 4.04296875, 's', 1e-05); near(h.k, 5.5555555556, 'k', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 13), Z: u(400, 3000), I: u(80, 800), D: u(3, 7), W: u(2, 6) }; let r; try { r = beamSpacing(v); } catch { continue; }
    near((r.q * r.s * v.L ** 2) / 8, r.M, 'moment'); near((5 * v.W * r.k * v.L ** 4) / (384 * 200 * v.I), v.L / 360, 'deflection');
  }
  for (const bad of [{ L: 8, Z: 0, I: 200, D: 4, W: 3 }]) { let threw = false; try { beamSpacing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
