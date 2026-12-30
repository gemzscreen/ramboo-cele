// Stage 3 checks for js/models/concreteHanger.js.
import { concreteHanger } from '../../js/models/concreteHanger.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 mm, 8 bars of 20, 2 MPa, 415 MPa, 8: 2513.27; 2(90 000 + 17 592.9)/1000 = 215.186; 85.6197; 938.708
  const h = concreteHanger({ a: 300, N: 8, d: 20, t: 2, y: 415, m: 8 });
  near(h.C, 215.18583772020568, 'C', 1e-05); near(h.f, 85.6197243913529, 'f', 1e-05); near(h.P, 938.7078848926302, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(200, 400), N: 8, d: u(20, 32), t: u(1.5, 2.5), y: u(415, 420), m: u(7, 9) }; let r; try { r = concreteHanger(v); } catch { continue; }
    near((v.t * (v.a ** 2 - r.A) + r.s * r.A) / 1000, r.C, 'concrete and steel before the crack');
  }
  for (const bad of [{ a: 300, N: 1, d: 10, t: 2, y: 415, m: 8 }]) { let threw = false; try { concreteHanger(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
