// Stage 3 checks for js/models/masonryLintel.js.
import { masonryLintel } from '../../js/models/masonryLintel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 200 mm, 20 kN/m3, 1 kN/m, d = 150, 140 MPa: 4 kN; 1.333333 + 0.5 = 1.833333; 97.00176 mm2
  const h = masonryLintel({ L: 2, t: 200, g: 20, w0: 1, d: 150, fs: 140 });
  near(h.W, 4, 'W', 1e-05); near(h.M, 1.8333333333333333, 'M', 1e-05); near(h.As, 97.00176366843033, 'As', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1.2, 4), t: u(150, 250), g: u(16, 22), w0: u(0.5, 2), d: u(120, 350), fs: 140 }; let r; try { r = masonryLintel(v); } catch { continue; }
    let M = 0; const m = 4000; for (let i = 0; i < m; i++) { const x = ((i + 0.5) * v.L) / 2 / m; M += (v.g * (v.t / 1000) * x + v.w0) * (v.L / 2 / m) * x; } near(M, r.M, 'moment at the middle from the loads on one half', 1e-4);
  }
  for (const bad of [{ L: 0, t: 200, g: 20, w0: 1, d: 150, fs: 140 }]) { let threw = false; try { masonryLintel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
