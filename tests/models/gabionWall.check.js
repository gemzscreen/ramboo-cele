// Stage 3 checks for js/models/gabionWall.js.
import { gabionWall } from '../../js/models/gabionWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m, 40%, 25, 18, 30 deg, 0.5: 15 kN/m3; 67.5 kN; 27 kN; 1.25; M = 15(2 + 1.875 + 1.5) = 80.625, 80.625/27 = 2.986111
  const h = gabionWall({ b: 2, n: 40, gs: 25, g: 18, q: 30, u: 0.5 });
  near(h.W, 67.5, 'W', 1e-05); near(h.Pa, 27, 'Pa', 1e-05); near(h.Fs, 1.25, 'Fs', 1e-05); near(h.Mr, 80.625, 'Mr', 1e-05); near(h.Fo, 2.986111111111111, 'Fo', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1.5, 3), n: u(25, 45), gs: u(24, 28), g: u(16, 20), q: u(28, 38), u: u(0.4, 0.7) }; let r; try { r = gabionWall(v); } catch { continue; }
    const a = r.Mr / r.W; if (!(a > v.b / 2 && a < v.b)) failures.push('the weight acts behind the middle'); near(gabionWall({ ...v, g: 2 * v.g }).Fo, r.Fo / 2, 'twice the push');
  }
  for (const bad of [{ b: 1, n: 40, gs: 25, g: 18, q: 30, u: 0.5 }]) { let threw = false; try { gabionWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
