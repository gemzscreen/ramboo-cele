// Stage 3 checks for js/models/dikeStress.js.
import { dikeStress } from '../../js/models/dikeStress.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 2, 4 m, 19, 5 m, 17.81: 76 kPa; a = 3, b = 8; 1.375(1.144169) - 0.375(0.540420) = 1.370575; 66.3127; 40 + 66.3127
  const h = dikeStress({ c: 6, s: 2, h: 4, g: 19, z: 5, k: 17.81 });
  near(h.q, 76, 'q', 1e-05); near(h.i, 66.31266293647084, 'i', 1e-05); near(h.v, 106.31266293647084, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(3, 12), s: u(1.5, 3), h: u(2, 8), g: u(17, 21), z: u(2, 12), k: u(15, 20) }; let r; try { r = dikeStress(v); } catch { continue; }
    let S = 0; const W = r.a + r.b; const n = 4000; for (let j = 0; j < n; j++) { const x = ((j + 0.5) * W) / n; const p = x < r.a ? r.q : (r.q * (W - x)) / r.b; S += (2 * 2 * p * v.z ** 3 * (W / n)) / (Math.PI * (x * x + v.z ** 2) ** 2); } near(S, r.i, 'sum of line loads', 1e-4);
  }
  for (const bad of [{ c: 6, s: 2, h: 4, g: 19, z: 5, k: 9 }]) { let threw = false; try { dikeStress(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
