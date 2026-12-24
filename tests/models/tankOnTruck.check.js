// Stage 3 checks for js/models/tankOnTruck.js.
import { tankOnTruck } from '../../js/models/tankOnTruck.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 x 2 x 1.5 m, 1.2 m deep, 2.943 m/s2: slope 0.3; the rear is full (1.5), front 0.6; mean 1.05; 0.9 m3 spilled; spill from 1.962 m/s2; 22.0725 kN
  const h = tankOnTruck({ L: 3, b: 2, H: 1.5, d: 1.2, a: 2.943 });
  near(h.y1, 1.5, 'y1', 1e-05); near(h.y2, 0.6, 'y2', 1e-05); near(h.V, 0.9, 'V', 1e-05); near(h.d2, 1.05, 'd2', 1e-05); near(h.a0, 1.962, 'a0', 1e-05); near(h.F, 22.0725, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(2, 5), b: u(1, 3), H: u(1, 2), d: u(0.2, 0.95), a: u(0.1, 6) }; let r; try { r = tankOnTruck(v); } catch { continue; }
    const m = 2000; let A = 0; for (let i = 0; i < m; i++) A += (Math.max(r.y1 - r.s * ((i + 0.5) / m) * v.L, 0) * v.L) / m; near(A * v.b + r.V, v.b * v.L * v.d, 'no water is lost from the count', 1e-3); if (r.V > 1e-9 !== v.a > r.a0 + 1e-9 && Math.abs(v.a - r.a0) > 1e-6) failures.push('start of the spill'); if (r.y1 > v.H + 1e-9) failures.push('higher than the wall');
  }
  for (const bad of [{ L: 3, b: 2, H: 1.5, d: 1.6, a: 2 }]) { let threw = false; try { tankOnTruck(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
