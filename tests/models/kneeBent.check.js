// Stage 3 checks for js/models/kneeBent.js.
import { kneeBent } from '../../js/models/kneeBent.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kN, 4 m, 1 m, 1 m, 8 m: 10; 30; 40 sqrt 2 = 56.5685
  const h = kneeBent({ F: 20, h: 4, c: 1, s: 1, L: 8 });
  near(h.V, 10, 'V', 1e-05); near(h.M, 30, 'M', 1e-05); near(h.B, 56.568542494923804, 'B', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { F: u(5, 60), h: u(3, 6), c: u(0.6, 1.8), s: u(0.6, 1.8), L: u(5, 12) }; let r; try { r = kneeBent(v); } catch { continue; }
    near((r.H - v.F / 2) * v.c, r.M, 'moment from the top of the post'); near(r.V * v.L, v.F * v.h, 'overturning');
  }
  for (const bad of [{ F: 20, h: 4, c: 1, s: 5, L: 8 }]) { let threw = false; try { kneeBent(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
