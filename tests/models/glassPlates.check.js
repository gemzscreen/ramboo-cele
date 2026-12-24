// Stage 3 checks for js/models/glassPlates.js.
import { glassPlates } from '../../js/models/glassPlates.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.0981 N/m, 1 mm: 2(0.0981)/(9810 x 0.001) = 0.02 m = 20 mm; tube 40; 9810(0.0004)(200)/2 = 392.4 mN
  const h = glassPlates({ s: 0.0981, b: 1, w: 200 });
  near(h.h, 20, 'h', 1e-05); near(h.ht, 40, 'ht', 1e-05); near(h.F, 392.4, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(0.06, 0.08), b: u(0.3, 2), w: u(50, 300) }; let r; try { r = glassPlates(v); } catch { continue; }
    near(2 * v.s * v.w, (9810 * v.w * v.b * r.h) / 1e6, 'surface carries the water');
  }
  for (const bad of [{ s: 0.07, b: 0, w: 200 }]) { let threw = false; try { glassPlates(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
