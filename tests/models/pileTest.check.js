// Stage 3 checks for js/models/pileTest.js.
import { pileTest } from '../../js/models/pileTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360 mm, 25 GPa, 16.2 m: c = 0.005 mm/kN, offset 7; 1000 kN: 5, 12; readings 10 at 1000 and 30 at 2000: 1000 + 2/0.015
  const h = pileTest({ b: 360, L: 16.2, E: 25, P1: 1000, P2: 2000, s1: 10, s2: 30 });
  near(h.d1, 5, 'd1', 1e-05); near(h.o1, 12, 'o1', 1e-05); near(h.Pf, 1133.3333333333333, 'Pf', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 450), L: u(12, 24), E: u(23, 30), P1: 1500, P2: 1900, s1: u(6, 9), s2: u(35, 60) }; let r; try { r = pileTest(v); } catch { continue; }
    near(v.s1 + r.k * (r.Pf - v.P1), (r.Pf * v.L * 1e6) / (v.b * v.b * v.E * 1000) + 4 + v.b / 120, 'both lines meet');
  }
  for (const bad of [{ b: 360, L: 16.2, E: 25, P1: 1000, P2: 2000, s1: 13, s2: 30 }]) { let threw = false; try { pileTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
