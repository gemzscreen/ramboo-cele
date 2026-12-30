// Stage 3 checks for js/models/parabolaFace.js.
import { parabolaFace } from '../../js/models/parabolaFace.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 3 m: 176.58; 9.81(12) = 117.72; 212.224; 353.16 + 132.435 = 485.595
  const h = parabolaFace({ h: 6, b: 3 });
  near(h.X, 176.58, 'X', 1e-05); near(h.W, 117.72, 'W', 1e-05); near(h.F, 212.2227480738104, 'F', 1e-05); near(h.M, 485.595, 'M', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(2, 15), b: u(1, 12) }; let r; try { r = parabolaFace(v); } catch { continue; }
    let X = 0; let W = 0; let M = 0; const N = 2000; for (let i = 0; i < N; i++) { const x = ((i + 0.5) * v.b) / N; const y = v.h * (x / v.b) ** 2; const p = 9.81 * (v.h - y); const dx = v.b / N; const dy = (2 * v.h * x * dx) / v.b ** 2; X += p * dy; W += p * dx; M += p * (x * dx + y * dy); } near(X, r.X, 'level push by strips', 1e-4); near(W, r.W, 'weight by strips', 1e-4); near(M, r.M, 'moment by strips', 1e-4);
  }
  for (const bad of [{ h: 6, b: 0 }]) { let threw = false; try { parabolaFace(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
