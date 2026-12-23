// Stage 3 checks for js/models/clearTheAir.js.
import { clearTheAir } from '../../js/models/clearTheAir.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m3, 10 m3/min, 200 to 25 ppm, factor 2: 12 ln 8 = 24.9533
  const h = clearTheAir({ V: 60, Q: 10, C0: 200, C: 25, K: 2 });
  near(h.t, 24.953298500158027, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(20, 120), Q: u(5, 25), C0: u(100, 400), C: u(10, 50), K: u(1, 4) }; let r; try { r = clearTheAir(v); } catch { continue; }
    let c = v.C0; const N = 4000; for (let i = 0; i < N; i++) c *= 1 - (v.Q * r.t) / (v.K * v.V * N); near(c, v.C, 'small steps', 0.01);
  }
  for (const bad of [{ V: 60, Q: 10, C0: 20, C: 25, K: 2 }]) { let threw = false; try { clearTheAir(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
