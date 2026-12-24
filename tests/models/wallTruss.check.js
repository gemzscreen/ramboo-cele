// Stage 3 checks for js/models/wallTruss.js.
import { wallTruss } from '../../js/models/wallTruss.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kN, 2 and 1.5 m: T = 120/1.5 = 80; B = 240/1.5 = 160; D = 60(2.5)/1.5 = 100
  const h = wallTruss({ P: 20, a: 2, h: 1.5 });
  near(h.T, 80, 'T', 1e-05); near(h.B, 160, 'B', 1e-05); near(h.D, 100, 'D', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(5, 60), a: u(1, 4), h: u(1, 4) }; let r; try { r = wallTruss(v); } catch { continue; }
    near(r.T + (r.D * v.a) / r.L, r.B, 'level forces at the cut'); near((r.D * v.h) / r.L, 3 * v.P, 'upright forces at the cut'); near(r.B * v.h, v.P * v.a * 6, 'moment at the wall');
  }
  for (const bad of [{ P: 20, a: 2, h: 0 }]) { let threw = false; try { wallTruss(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
