// Stage 3 checks for js/models/selfOpeningGate.js.
import { selfOpeningGate } from '../../js/models/selfOpeningGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: h 1.8, b 1.5, shaft 0.8, 1.8 m above the top: F = 71.5149, c = 0.8, M = 0, at 1.8
  const h = selfOpeningGate({ y: 1.8, a: 0.8, h: 1.8, b: 1.5 });
  near(h.F, 71.5149, 'F', 1e-09); near(h.c, 0.8, 'c', 1e-09); near(h.M, 0, 'M', 1e-09); near(h.at, 1.8, 'at', 1e-09);
  for (let i = 0; i < runs; i++) {
    const v = { y: u(0, 5), a: u(0.3, 1.4), h: u(1.5, 3), b: u(1, 3) }; let r; try { r = selfOpeningGate(v); } catch { continue; }
    const N = 2000; let M = 0; for (let k = 0; k < N; k++) { const z = ((k + 0.5) * v.h) / N; M += ((9.81 * (v.y + v.h - z) * v.b * v.h) / N) * (z - v.a); } near(M / r.F, r.M / r.F, 'moment by strips', 1e-5); if (r.M > 1e-9 !== v.y > r.at && Math.abs(v.y - r.at) > 1e-6) failures.push('opening level');
  }
  for (const bad of [{ y: -1, a: 0.8, h: 1.8, b: 1.5 }]) { let threw = false; try { selfOpeningGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
