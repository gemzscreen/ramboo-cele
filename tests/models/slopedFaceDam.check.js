// Stage 3 checks for js/models/slopedFaceDam.js.
import { slopedFaceDam } from '../../js/models/slopedFaceDam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m, 10 m of water, 2, 2, 3 m, 0.7: 81.75; RM 1632 + 2304 + 864 + 526.833333 = 5326.83333; OM 1635; 3.25800204; 0.7(1377.75)/490.5 = 1.96620795
  const h = slopedFaceDam({ H: 12, h: 10, t: 2, a: 2, c: 3, mu: 0.7 });
  near(h.Wv, 81.75, 'Wv', 1e-05); near(h.over, 3.25800204, 'over', 1e-05); near(h.slide, 1.96620795, 'slide', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(6, 20), h: u(3, 6), t: u(1, 4), a: u(0.5, 4), c: u(1, 8), mu: u(0.5, 0.8) }; let r; try { r = slopedFaceDam(v); } catch { continue; }
    let N = 0; let M = 0; const K = 3000; for (let j = 0; j < K; j++) { const x = ((j + 0.5) * r.B) / K; const up = r.B - x; const z = up < v.a ? (up / v.a) * v.H : x < v.c ? (x / v.c) * v.H : v.H; const w = ((24 * z + (up < v.a ? 9.81 * Math.max(0, v.h - z) : 0)) * r.B) / K; N += w; M += w * x; } near(N, r.N, 'columns', 2e-3); near(M, r.RM, 'moment of columns', 2e-3);
  }
  for (const bad of [{ H: 12, h: 13, t: 2, a: 2, c: 3, mu: 0.7 }]) { let threw = false; try { slopedFaceDam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
