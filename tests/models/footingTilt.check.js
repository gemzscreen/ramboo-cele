// Stage 3 checks for js/models/footingTilt.js.
import { footingTilt } from '../../js/models/footingTilt.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 by 2 m, 600 kN, 90 kN m, 20 MN/m^3: 100/20 = 5; 90/(20 x 4.5) = 1; 5 + 1.5; 1 x 5
  const h = footingTilt({ L: 3, W: 2, P: 600, M: 90, k: 20, H: 5 });
  near(h.y, 5, 'y', 1e-05); near(h.a, 1, 'a', 1e-05); near(h.e, 6.5, 'e', 1e-05); near(h.x, 5, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1.5, 4), W: u(1.2, 3), P: u(300, 1500), M: u(20, 70), k: u(10, 60), H: u(3, 8) }; let r; try { r = footingTilt(v); } catch { continue; }
    let F = 0; let T = 0; const n = 1000; for (let i = 0; i < n; i++) { const s = ((i + 0.5) / n - 0.5) * v.L; const p = v.k * (r.y + r.a * s) * v.W * (v.L / n); F += p; T += p * s; } near(F, v.P, 'load', 1e-4); near(T, v.M, 'moment', 1e-4);
  }
  for (const bad of [{ L: 3, W: 2, P: 600, M: 400, k: 20, H: 5 }]) { let threw = false; try { footingTilt(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
