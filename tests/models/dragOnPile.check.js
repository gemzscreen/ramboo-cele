// Stage 3 checks for js/models/dragOnPile.js.
import { dragOnPile } from '../../js/models/dragOnPile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.4 m, 4 m at 18, 0.25; 12 m, 60 kPa, 0.7, 2.5: 45.2389; 633.3451 + 67.8584 = 701.2035; 280.4814 - 45.2389
  const h = dragOnPile({ d: 0.4, H: 4, g: 18, k: 0.25, L: 12, c: 60, a: 0.7, F: 2.5 });
  near(h.D, 45.23893421169302, 'D', 1e-05); near(h.U, 701.2034802812418, 'U', 1e-05); near(h.A, 235.2424579008037, 'A', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.3, 0.6), H: u(2, 4), g: u(16, 20), k: u(0.2, 0.3), L: u(12, 20), c: u(50, 90), a: u(0.5, 0.9), F: u(2, 3) }; let r; try { r = dragOnPile(v); } catch { continue; }
    let D = 0; const N = 1000; for (let i = 0; i < N; i += 1) D += v.k * v.g * ((i + 0.5) * v.H / N) * Math.PI * v.d * (v.H / N); near(D, r.D, 'strips of fill'); near((r.A + r.D) * v.F, r.S + r.T, 'load on the clay part');
  }
  for (const bad of [{ d: 0.4, H: 40, g: 18, k: 0.25, L: 12, c: 60, a: 0.7, F: 2.5 }]) { let threw = false; try { dragOnPile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
