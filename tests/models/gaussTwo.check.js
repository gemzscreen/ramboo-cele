// Stage 3 checks for js/models/gaussTwo.js.
import { gaussTwo } from '../../js/models/gaussTwo.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 L/s, 20 min, 30 min: points 6.3397460 and 23.6602540; 36.4169785, 15.3180985; 0.9(51.7350770) = 46.5615693
  const h = gaussTwo({ q0: 50, T: 20, b: 30 });
  near(h.t1, 6.339746, 't1', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { q0: u(10, 90), T: u(10, 40), b: u(10, 50) }; let r; try { r = gaussTwo(v); } catch { continue; }
    const p = (t) => 1 + t + t * t + t ** 3; near((v.b / 2) * (p(r.t1) + p(r.t2)), v.b + v.b ** 2 / 2 + v.b ** 3 / 3 + v.b ** 4 / 4, 'exact for a cubic', 1e-6); if (Math.abs(r.V / r.exact - 1) > 0.002 * Math.max(0.05, (v.b / v.T) ** 4)) failures.push('far from the exact volume'); near(r.V / 0.03 / v.b, r.q1 + r.q2, 'two flows');
  }
  for (const bad of [{ q0: 50, T: 0, b: 30 }]) { let threw = false; try { gaussTwo(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
