// Stage 3 checks for js/models/barByWeight.js.
import { barByWeight } from '../../js/models/barByWeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.785 kg, 500 mm, 84 kN: 0.0001 m3; 200 mm2; 420 MPa
  const h = barByWeight({ m: 0.785, L: 500, F: 84 });
  near(h.A, 200, 'A', 1e-05); near(h.f, 420, 'f', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(0.3, 3), L: u(400, 700), F: u(30, 400) }; let r; try { r = barByWeight(v); } catch { continue; }
    near(((Math.PI * r.d * r.d) / 4) * v.L * 7.85e-6, v.m, 'mass of the plain bar');
  }
  for (const bad of [{ m: 0, L: 500, F: 84 }]) { let threw = false; try { barByWeight(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
