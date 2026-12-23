// Stage 3 checks for js/models/openTankShape.js.
import { openTankShape } from '../../js/models/openTankShape.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m2: x 2, h 1, V 4
  const h = openTankShape({ A: 12 });
  near(h.x, 2, 'x', 1e-05); near(h.h, 1, 'h', 1e-05); near(h.V, 4, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(3, 60) }; let r; try { r = openTankShape(v); } catch { continue; }
    near(r.x * r.x + 4 * r.x * r.h, v.A, 'area of plate'); for (let j = 0; j < 40; j++) { const x = r.x * u(0.5, 1.5); const y = r.x * u(0.5, 1.5); const h = (v.A - x * y) / (2 * (x + y)); if (h > 0 && x * y * h > r.V * (1 + 1e-12)) failures.push('a larger tank exists'); }
  }
  for (const bad of [{ A: 0 }]) { let threw = false; try { openTankShape(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
