// Stage 3 checks for js/models/ladderOnWall.js.
import { ladderOnWall } from '../../js/models/ladderOnWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: L = 5, 60°, W = 200, P = 700, s = 4: wall = (500 + 2800)/(5 × 1.7320508) = 381.0512 N; N = 900; floor = 977.34334 N; mu = 0.4233902.
  const h = ladderOnWall({ L: 5, theta: 60, W: 200, P: 700, s: 4 });
  near(h.wall, 381.0512, 'wall'); near(h.floor, 977.34334, 'floor'); near(h.mu, 0.4233902, 'mu');
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 8), theta: u(45, 80), W: u(100, 400), P: u(400, 1000) }; v.s = v.L * u(0.1, 1); const r = ladderOnWall(v); const t = (v.theta * Math.PI) / 180;
    // Moments about the top of the ladder.
    const x = v.L * Math.cos(t); const y = v.L * Math.sin(t);
    near(r.N * x - r.mu * r.N * y - (v.W * x) / 2 - v.P * (v.L - v.s) * Math.cos(t), 0, 'moment about the top', 1e-7 * v.P * v.L);
  }
  for (const bad of [{ L: 5, theta: 90, W: 200, P: 700, s: 4 }, { L: 5, theta: 60, W: 200, P: 700, s: 6 }]) { let threw = false; try { ladderOnWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
