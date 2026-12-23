// Stage 3 checks for js/models/parabolicTendon.js.
import { parabolicTendon } from '../../js/models/parabolicTendon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 600, 12 m, 800 kN, e 200, w 15: wb = 1280/144 = 8.88888889; Mnet = 6.1111(18) = 110; S = 18e6; bottom = 6.11111 - 4.44444 = 1.66666667.
  const h = parabolicTendon({ b: 300, h: 600, L: 12, P: 800, e: 200, w: 15 });
  near(h.wb, 8.88888889, 'wb'); near(h.Mnet, 110, 'Mnet'); near(h.bottom, 1.66666667, 'bottom');
  for (let i = 0; i < runs; i++) {
    const v = { b: u(200, 500), h: u(400, 900), L: u(8, 18), P: u(400, 1500), e: u(80, 300), w: u(8, 40) }; const r = parabolicTendon(v);
    // The usual form: P/A, Pe/S and M/S added at midspan.
    const M = (v.w * v.L ** 2) / 8; near(-(v.P * 1000) / (v.b * v.h) - (v.P * 1000 * v.e) / r.S + (M * 1e6) / r.S, r.bottom, 'bottom'); near(M - (v.P * v.e) / 1000, r.Mnet, 'Mnet');
  }
  for (const bad of [{ b: 300, h: 0, L: 12, P: 800, e: 200, w: 15 }]) { let threw = false; try { parabolicTendon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
