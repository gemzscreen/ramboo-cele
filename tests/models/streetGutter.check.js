// Stage 3 checks for js/models/streetGutter.js.
import { streetGutter } from '../../js/models/streetGutter.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 4%, 1%, 0.016, 0.9, 100 mm/h, 10 m: 120 mm; A = 0.18; R = 0.18/3.122399; Q from Manning; L = 4Q in L/s
  const h = streetGutter({ T: 3, x: 4, s: 1, k: 0.016, c: 0.9, i: 100, W: 10 });
  near(h.y, 120, 'y', 1e-05); near(h.Q, 167.88372210802862, 'Q', 1e-05); near(h.L, 671.5348884321145, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(1, 3), x: u(1.5, 5), s: u(0.3, 4), k: u(0.012, 0.018), c: u(0.6, 0.95), i: u(60, 180), W: u(6, 20) }; let r; try { r = streetGutter(v); } catch { continue; }
    near(((v.c * v.i * r.L * v.W) / 3600), r.Q, 'rain on the strip');
  }
  for (const bad of [{ T: 3, x: 4, s: 1, k: 0.016, c: 1.2, i: 100, W: 10 }]) { let threw = false; try { streetGutter(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
