// Stage 3 checks for js/models/canalEnd.js.
import { canalEnd } from '../../js/models/canalEnd.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 286 mm: 400 mm; 2 m: 2 sqrt(9.81 x 0.064) = 1.584714; over 0.572 m2: 2.770479
  const h = canalEnd({ b: 2, y: 286 });
  near(h.yc, 400, 'yc', 1e-05); near(h.Q, 1.5847271058450412, 'Q', 1e-05); near(h.V, 2.770501933295527, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.5, 5), y: u(100, 700) }; let r; try { r = canalEnd(v); } catch { continue; }
    const V = r.Q / (v.b * r.yc / 1000); near((V * V) / (9.81 * r.yc / 1000), 1, 'Froude number of 1');
  }
  for (const bad of [{ b: 2, y: 0 }]) { let threw = false; try { canalEnd(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
