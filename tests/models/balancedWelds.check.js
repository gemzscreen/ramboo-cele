// Stage 3 checks for js/models/balancedWelds.js.
import { balancedWelds } from '../../js/models/balancedWelds.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100, 28, 400 kN, 6 mm: 0.92008980 kN/mm; 434.74017; 0.72 of it 313.01292; less 50
  const h = balancedWelds({ b: 100, y: 28, T: 400, w: 6 });
  near(h.total, 434.74, 'total', 1e-05); near(h.L1, 313.0129, 'L1', 1e-05); near(h.L1e, 263.0129, 'L1e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(75, 150), y: u(20, 37), T: u(200, 700), w: u(5, 10) }; let r; try { r = balancedWelds(v); } catch { continue; }
    near(r.q * r.L1 * v.y, r.q * r.L2 * (v.b - v.y), 'two welds about the centroid'); near(r.L1e * v.y, r.L2e * (v.b - v.y) + v.b * (v.b / 2 - v.y), 'three welds about the centroid', 1e-6); near(r.q * (r.L1e + r.L2e + v.b), v.T, 'force');
  }
  for (const bad of [{ b: 150, y: 40, T: 100, w: 8 }]) { let threw = false; try { balancedWelds(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
