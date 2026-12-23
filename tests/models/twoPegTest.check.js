// Stage 3 checks for js/models/twoPegTest.js.
import { twoPegTest } from '../../js/models/twoPegTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.5, 1.2, 1.42, 1.18: 0.3; 1.12; 0.06
  const h = twoPegTest({ a1: 1.5, b1: 1.2, a2: 1.42, b2: 1.18 });
  near(h.d, 0.3, 'd', 1e-05); near(h.c, 1.12, 'c', 1e-05); near(h.e, 0.06, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a1: u(1, 2), b1: u(1, 2), a2: u(1.2, 2.5), b2: u(1, 2) }; let r; try { r = twoPegTest(v); } catch { continue; }
    near(v.a2 - (v.b2 - r.e) + 9, r.d + 9, 'the corrected reading gives the true rise');
  }
  for (const bad of [{ a1: 1.5, b1: 0, a2: 1.42, b2: 1.18 }]) { let threw = false; try { twoPegTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
