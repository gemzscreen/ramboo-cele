// Stage 3 checks for js/models/freeWall.js.
import { freeWall } from '../../js/models/freeWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 21 kN/m3, 0.2 m, 0.4 kPa, 1.5: 0.84/0.6 = 1.4
  const h = freeWall({ g: 21, t: 0.2, p: 0.4, F: 1.5 });
  near(h.H, 1.4, 'H', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { g: u(18, 25), t: u(0.1, 0.4), p: u(0.2, 1.5), F: u(1, 3) }; let r; try { r = freeWall(v); } catch { continue; }
    near((v.g * v.t * r.H * v.t) / 2, (v.F * v.p * r.H ** 2) / 2, 'moments');
  }
  for (const bad of [{ g: 21, t: 0, p: 0.4, F: 1.5 }]) { let threw = false; try { freeWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
