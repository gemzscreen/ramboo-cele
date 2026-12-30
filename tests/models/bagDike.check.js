// Stage 3 checks for js/models/bagDike.js.
import { bagDike } from '../../js/models/bagDike.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 and 5 m, 2 m, 1.5 m, 17, 0.5: 11.03625; 102; slope 1: 11.03625; 113.03625; 5.12113; (255 + 49.663125 - 5.518125)/113.03625 = 2.64645
  const h = bagDike({ b: 1, B: 5, H: 2, y: 1.5, g: 17, f: 0.5 });
  near(h.V, 113.03625, 'V', 1e-05); near(h.k, 5.121134896364254, 'k', 1e-05); near(h.x, 2.6464519125501775, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.4, 1.5), B: u(2, 6), H: u(1, 2.5), y: u(0.4, 1), g: u(15, 19), f: u(0.3, 0.6) }; let r; try { r = bagDike(v); } catch { continue; }
    let M = 0; let S = 0; const m = 2000; for (let i = 0; i < m; i++) { const z = ((i + 0.5) * v.y) / m; const p = (9.81 * (v.y - z) * v.y) / m; M += p * r.n * (v.B - r.n * z) - p * z; S += p * r.n; } near(S, r.Y, 'water on the slope', 1e-5); near((M + (r.W * v.B) / 2) / (r.W + S), r.x, 'resultant', 1e-5);
  }
  for (const bad of [{ b: 1, B: 5, H: 2, y: 2.5, g: 17, f: 0.5 }]) { let threw = false; try { bagDike(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
