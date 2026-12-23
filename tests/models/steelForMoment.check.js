// Stage 3 checks for js/models/steelForMoment.js.
import { steelForMoment } from '../../js/models/steelForMoment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 500, 250 kN.m, 28 MPa: Rn 3.70370370; rho = 0.0573493976(1 - √0.688764395) = 0.00975408; As 1463.11; a = 85.0411, c 100.048; least 1.4(150000)/415 = 506.024096
  const h = steelForMoment({ b: 300, d: 500, Mu: 250, fc: 28 });
  near(h.Rn, 3.7037037, 'Rn', 1e-05); near(h.least, 506.024096, 'least', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 450), d: u(400, 700), Mu: u(100, 300), fc: u(21, 42) }; let r; try { r = steelForMoment(v); } catch { continue; }
    near((0.9 * r.As * 415 * (v.d - r.a / 2)) / 1e6, v.Mu, 'the steel gives back the moment'); near(0.85 * v.fc * v.b * r.a, r.As * 415, 'compression and tension');
  }
  for (const bad of [{ b: 200, d: 300, Mu: 400, fc: 21 }]) { let threw = false; try { steelForMoment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
