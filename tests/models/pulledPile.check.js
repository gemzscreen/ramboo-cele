// Stage 3 checks for js/models/pulledPile.js.
import { pulledPile } from '../../js/models/pulledPile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.5 m, 12 m, 80 kPa, 0.5, 2: 20 pi per m = 753.9822 kN; 1.5 pi per m = 56.54867; 433.5398; 11.5 pi per m: 500 kN needs 13.83955 m
  const h = pulledPile({ d: 0.5, L: 12, c: 80, a: 0.5, F: 2, T: 500 });
  near(h.Qs, 753.9822368615503, 'Qs', 1e-05); near(h.W, 56.548667764616276, 'W', 1e-05); near(h.P, 433.53978619539146, 'P', 1e-05); near(h.Ln, 13.839560268860465, 'Ln', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.3, 1), L: u(6, 20), c: u(40, 150), a: u(0.35, 0.9), F: u(2, 3), T: u(100, 900) }; let r; try { r = pulledPile(v); } catch { continue; }
    near(pulledPile({ ...v, L: r.Ln }).P, v.T, 'the new length carries the pull');
  }
  for (const bad of [{ d: 0.5, L: 12, c: 80, a: 1.2, F: 2, T: 500 }]) { let threw = false; try { pulledPile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
