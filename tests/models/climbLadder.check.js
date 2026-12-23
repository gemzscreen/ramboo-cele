// Stage 3 checks for js/models/climbLadder.js.
import { climbLadder } from '../../js/models/climbLadder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3.6 m out, 4.8 m up, 700 N at 3 m, 200 N: 3.6(100 + 350)/4.8 = 337.5; 337.5/900 = 0.375; 0.4: 1.0666667; 6(480 - 100)/700 = 3.2571429
  const h = climbLadder({ a: 3.6, s: 3, W: 700, w: 200, mu: 0.4 });
  near(h.H, 337.5, 'H', 1e-6); near(h.need, 0.375, 'need', 1e-6); near(h.FS, 1.0666667, 'FS', 1e-6); near(h.sMax, 3.2571429, 'sMax', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(0.6, 5), s: u(0, 6), W: u(400, 1200), w: u(80, 400), mu: u(0.15, 0.8) }; let r; try { r = climbLadder(v); } catch { continue; }
    const x = (v.s * v.a) / 6; near(r.H * r.top, v.w * (v.a / 2) + v.W * x, 'moments about the foot'); near(r.N * v.a, r.H * r.top + v.w * (v.a / 2) + v.W * (v.a - x), 'moments about the top'); if (r.sMax > 0 && r.sMax < 6) near(climbLadder({ ...v, s: r.sMax }).FS, 1, 'about to slip');
  }
  for (const bad of [{ a: 6, s: 3, W: 700, w: 200, mu: 0.4 }]) { let threw = false; try { climbLadder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
