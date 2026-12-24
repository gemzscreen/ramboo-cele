// Stage 3 checks for js/models/noTension.js.
import { noTension } from '../../js/models/noTension.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 600, e = 200, 10 m, 15.68 kN/m, 24: 4.32 + 15.68 = 20: 250 kN m; 250 000/300 = 833.3333 kN; 9.259259 MPa
  const h = noTension({ b: 300, h: 600, e: 200, L: 10, w: 15.68, g: 24 });
  near(h.M, 250, 'M', 1e-05); near(h.P, 833.3333333333334, 'P', 1e-05); near(h.f, 9.25925925925926, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 500), h: u(450, 900), e: u(100, 220), L: u(8, 18), w: u(5, 30), g: 24 }; let r; try { r = noTension(v); } catch { continue; }
    const [A, Z] = [v.b * v.h, (v.b * v.h ** 2) / 6]; const [p, m] = [1000 * r.P, 1e6 * r.M]; if (Math.abs(p / A + (p * v.e) / Z - m / Z) > 1e-9 * (m / Z)) failures.push('no stress at the bottom'); near(p / A - (p * v.e) / Z + m / Z, r.f, 'stress at the top');
  }
  for (const bad of [{ b: 300, h: 600, e: 300, L: 10, w: 15.68, g: 24 }]) { let threw = false; try { noTension(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
