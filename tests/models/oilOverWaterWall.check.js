// Stage 3 checks for js/models/oilOverWaterWall.js.
import { oilOverWaterWall } from '../../js/models/oilOverWaterWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 m of 0.8 over 2 m, 3 m long: 16.95168, 56.5056, 58.86; 132.31728; moments 286.98566, y = 2.168921
  const h = oilOverWaterWall({ a: 1.2, s: 0.8, c: 2, b: 3 });
  near(h.F1, 16.95168, 'F1', 1e-05); near(h.F, 132.31728, 'F', 1e-05); near(h.y, 2.1689205219454326, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.5, 3), s: u(0.7, 0.95), c: u(0.5, 4), b: u(1, 8) }; let r; try { r = oilOverWaterWall(v); } catch { continue; }
    let S = 0; let M = 0; const N = 2000; const H = v.a + v.c; for (let k = 0; k < N; k++) { const z = ((k + 0.5) * H) / N; const p = 9.81 * (z < v.a ? v.s * z : v.s * v.a + z - v.a); S += (p * v.b * H) / N; M += (p * z * v.b * H) / N; } near(S, r.F, 'strips', 1e-3); near(M / S, r.y, 'strips, center', 1e-3);
  }
  for (const bad of [{ a: 1.2, s: 1.8, c: 2, b: 3 }]) { let threw = false; try { oilOverWaterWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
