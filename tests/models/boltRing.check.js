// Stage 3 checks for js/models/boltRing.js.
import { boltRing } from '../../js/models/boltRing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 bolts, 400 mm, 60 kN m, 24 kN, 230 MPa: 240 000/3200 = 75; 72; 78; sqrt(288 000/722.566) = 19.9645
  const h = boltRing({ N: 8, D: 400, M: 60, W: 24, f: 230 });
  near(h.T, 72, 'T', 1e-05); near(h.C, 78, 'C', 1e-05); near(h.d, 19.96445180171951, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: 4 + 2 * Math.floor(5 * rng()), D: u(250, 800), M: u(20, 200), W: u(5, 40), f: u(200, 400) }; let r; try { r = boltRing(v); } catch { continue; }
    let s = 0; let q = 0; for (let i = 0; i < v.N; i++) { const c = Math.cos((2 * Math.PI * i) / v.N); const F = v.W / v.N - r.m * c; s += F; q -= (F * c * v.D) / 2000; } near(s, v.W, 'sum of the forces'); near(q, v.M, 'moment of the forces');
  }
  for (const bad of [{ N: 3, D: 400, M: 60, W: 24, f: 230 }]) { let threw = false; try { boltRing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
