// Stage 3 checks for js/models/joistTest.js.
import { joistTest } from '../../js/models/joistTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 by 150, 2.4 m, 4 kN at 7 mm, 15 kN: 32; 23(4)(2400^3)/(108(50)(150^3)(7)) = 9.96910053; 1.5
  const h = joistTest({ b: 50, d: 150, L: 2.4, P1: 4, y1: 7, Pm: 15 });
  near(h.R, 32, 'R', 1e-05); near(h.E, 9.96910053, 'E', 1e-05); near(h.tau, 1.5, 'tau', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(40, 100), d: u(100, 250), L: u(1.8, 4), P1: u(2, 6), y1: u(4, 14), Pm: u(12, 40) }; let r; try { r = joistTest(v); } catch { continue; }
    const l = 1000 * v.L; const I = (v.b * v.d ** 3) / 12; const a = l / 3; near((1000 * v.P1 / 2 * a * (3 * l * l - 4 * a * a)) / (24 * 1000 * r.E * I), v.y1, 'two loads on a beam'); near((r.M * 1e6 * v.d) / 2 / I, r.R, 'Mc/I');
  }
  for (const bad of [{ b: 50, d: 150, L: 2.4, P1: 16, y1: 7, Pm: 15 }]) { let threw = false; try { joistTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
