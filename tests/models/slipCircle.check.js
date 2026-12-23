// Stage 3 checks for js/models/slipCircle.js.
import { slipCircle } from '../../js/models/slipCircle.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Taylor, clay at 60 degrees: stability number 0.191, so the smallest safety is cu/(0.191 y H) = 30/(0.191(18)(8)) = 1.0908; circle at (0, 10): R = 10, comes out at (sqrt(100 - 4), 8)
  const h = slipCircle({ H: 8, b: 60, cu: 30, y: 18, xc: 0, yc: 10 });
  near(h.R, 10, 'R', 1e-5); near(h.hold, 4108.3158, 'hold', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(4, 12), b: u(45, 80), cu: u(15, 80), y: u(16, 20), xc: u(-5, 6), yc: u(12, 24) }; let r; try { r = slipCircle(v); } catch { continue; }
    let M = 0; const N = 20000; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * r.end[0]) / N; M += (v.y * (r.top(x) - r.arcAt(x)) * (x - v.xc) * r.end[0]) / N; } near(M, r.drive, 'upright strips', 2e-3); near(v.cu * r.R * r.arc, r.hold, 'strength along the arc'); if (r.worst.FS > r.FS * 1.01) failures.push('a worse circle was missed'); if (i === 0) for (const [b, m] of [[60, 0.191], [75, 0.219], [80, 0.232]]) near(3000 / (slipCircle({ H: 8, b, cu: 30, y: 18, xc: 2, yc: 12 }).worst.FS * 18 * 8), 100 * m, 'Taylor chart', 2e-2);
  }
  for (const bad of [{ H: 8, b: 60, cu: 30, y: 18, xc: 0, yc: 5 }]) { let threw = false; try { slipCircle(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
