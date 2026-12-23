// Stage 3 checks for js/models/undrainedTriaxial.js.
import { undrainedTriaxial } from '../../js/models/undrainedTriaxial.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200, 170, 110 kPa: asin(170/570) = 17.3522611; asin(170/350) = 29.0592811; 110/170 = 0.647058824
  const h = undrainedTriaxial({ s3: 200, dd: 170, uf: 110 });
  near(h.phi, 17.3522611, 'phi', 1e-05); near(h.phie, 29.0592811, 'phie', 1e-05); near(h.Af, 0.647058824, 'Af', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s3: u(100, 400), dd: u(80, 400), uf: u(20, 90) }; let r; try { r = undrainedTriaxial(v); } catch { continue; }
    const N = (a) => Math.tan(((45 + a / 2) * Math.PI) / 180) ** 2; near(r.s1, v.s3 * N(r.phi), 'total stresses'); near(r.s1 - v.uf, (v.s3 - v.uf) * N(r.phie), 'effective stresses');
  }
  for (const bad of [{ s3: 200, dd: 170, uf: 210 }]) { let threw = false; try { undrainedTriaxial(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
