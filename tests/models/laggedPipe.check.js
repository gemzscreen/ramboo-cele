// Stage 3 checks for js/models/laggedPipe.js.
import { laggedPipe } from '../../js/models/laggedPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm pipe, 50 mm, 0.05, 150 to 30, 40 m: 12 pi/ln 2 = 54.38825 W/m; 2.175530 kW
  const h = laggedPipe({ d: 100, t: 50, k: 0.05, T1: 150, T2: 30, L: 40 });
  near(h.q, 54.38832170192632, 'q', 1e-05); near(h.Q, 2.175532868077053, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(50, 300), t: u(20, 100), k: u(0.03, 0.08), T1: u(100, 250), T2: u(25, 50), L: u(10, 100) }; let r; try { r = laggedPipe(v); } catch { continue; }
    let R = 0; const n = 2000; for (let i = 0; i < n; i++) R += v.t / n / (2 * Math.PI * v.k * (r.r1 + ((i + 0.5) * v.t) / n)); near((v.T1 - v.T2) / R, r.q, 'thin shells in a row', 1e-4);
  }
  for (const bad of [{ d: 100, t: 50, k: 0.05, T1: 30, T2: 30, L: 40 }]) { let threw = false; try { laggedPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
