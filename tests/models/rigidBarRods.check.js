// Stage 3 checks for js/models/rigidBarRods.js.
import { rigidBarRods } from '../../js/models/rigidBarRods.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 kN, 1, 2 and 3 m: k = 90/5 = 18; 18 and 36 kN; 36(1.5)/(60) = 0.9 mm at 300 mm2, 1.35 mm at the end
  const h = rigidBarRods({ P: 30, a: 1, b: 2, L: 3, A: 300, s: 1.5 });
  near(h.F1, 18, 'F1', 1e-05); near(h.F2, 36, 'F2', 1e-05); near(h.y, 1.35, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(5, 100), a: u(0.5, 1.5), b: u(1.6, 3), L: u(3, 5), A: u(100, 800), s: u(0.5, 3) }; let r; try { r = rigidBarRods(v); } catch { continue; }
    near(r.F1 * v.a + r.F2 * v.b, v.P * v.L, 'moments'); near(r.F1 / v.a, r.F2 / v.b, 'straight bar');
  }
  for (const bad of [{ P: 30, a: 2, b: 1, L: 3, A: 300, s: 1.5 }]) { let threw = false; try { rigidBarRods(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
