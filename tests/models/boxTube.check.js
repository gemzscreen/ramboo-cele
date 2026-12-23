// Stage 3 checks for js/models/boxTube.js.
import { boxTube } from '../../js/models/boxTube.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 by 300, 8 mm, 60 kN.m, 4 m: q 500; 62.5; round: 60e6 pi/(2(250000)(8)) = 47.12389; 60e9(4)(1000)/(4(3.6e9)(616000)) = 0.027056277 rad = 1.5502105 deg
  const h = boxTube({ b: 200, h: 300, t: 8, T: 60, L: 4 });
  near(h.q, 500, 'q', 1e-5); near(h.tau, 62.5, 'tau', 1e-5); near(h.twist, 1.5502105, 'twist', 1e-5); near(h.tauR, 47.12389, 'tauR', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(100, 400), h: u(100, 500), t: u(4, 16), T: u(10, 150), L: u(2, 8) }; let r; try { r = boxTube(v); } catch { continue; }
    // Moments of the shear flow of the four walls about the middle, and the energy stored in them.
    near(2 * (r.q * v.b) * (v.h / 2) + 2 * (r.q * v.h) * (v.b / 2), 1e6 * v.T, 'moment of the flow'); const rr = (v.b + v.h) / Math.PI; near(r.tauR * 2 * Math.PI * rr * v.t * rr, 1e6 * v.T, 'round tube'); const U = ((r.tau * r.tau) / (2 * 77000)) * 2 * (v.b + v.h) * v.t * v.L * 1000; near((2 * U) / (1e6 * v.T), (r.twist * Math.PI) / 180, 'energy');
  }
  for (const bad of [{ b: 200, h: 300, t: 0, T: 60, L: 4 }]) { let threw = false; try { boxTube(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
