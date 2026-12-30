// Stage 3 checks for js/models/pondPipe.js.
import { pondPipe } from '../../js/models/pondPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 m2, 200 m, 200 mm, 0.02, 9 and 4 m: K = 21.5; 0.0314159(2.86583) = 0.0900327; 0.0600218; 20 000/0.150055/3600 = 37.0239 h
  const h = pondPipe({ A: 2000, L: 200, D: 200, f: 0.02, h: 9, k: 4 });
  near(h.Q, 90.03293312551283, 'Q', 1e-05); near(h.q, 60.02195541700855, 'q', 1e-05); near(h.T, 37.023489267937215, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(300, 8000), L: u(30, 600), D: u(100, 500), f: u(0.015, 0.03), h: u(5, 12), k: u(1, 4.5) }; let r; try { r = pondPipe(v); } catch { continue; }
    let t = 0; const n = 2000; for (let i = 0; i < n; i++) { const z = v.k + ((i + 0.5) * (v.h - v.k)) / n; t += (v.A * (v.h - v.k)) / n / ((r.Q / 1000) * Math.sqrt(z / v.h)); } near(t / 3600, r.T, 'slice by slice', 1e-5);
  }
  for (const bad of [{ A: 2000, L: 200, D: 200, f: 0.02, h: 3, k: 4 }]) { let threw = false; try { pondPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
