// Stage 3 checks for js/models/trapezoidFlow.js.
import { trapezoidFlow } from '../../js/models/trapezoidFlow.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 1.5 m, 1:1, 1 m/km: A 6.75; P 3 + 3(1.41421356) = 7.24264069; R 0.93198051; V 0.95413(0.0316228)/0.015
  const h = trapezoidFlow({ b: 3, y: 1.5, z: 1, S: 1 });
  near(h.A, 6.75, 'A', 0.0001); near(h.P, 7.24264069, 'P', 0.0001); near(h.V, 2.0114832, 'V', 0.0001); near(h.T, 6, 'T', 0.0001);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 6), y: u(0.3, 3), z: u(0, 2.5), S: u(0.2, 10) }; let r; try { r = trapezoidFlow(v); } catch { continue; }
    const k = Math.sqrt(1 + v.z * v.z); const yb = Math.sqrt(r.A / (2 * k - v.z)); const best = trapezoidFlow({ ...v, b: 2 * yb * (k - v.z), y: yb }); near(best.A, r.A, 'same area'); near(best.P, r.least, 'best shape'); near(best.Rh, yb / 2, 'half of the depth'); if (r.P < r.least - 1e-9) failures.push('less than the least perimeter');
  }
  for (const bad of [{ b: 3, y: 0, z: 1, S: 1 }]) { let threw = false; try { trapezoidFlow(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
