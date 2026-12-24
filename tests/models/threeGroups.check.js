// Stage 3 checks for js/models/threeGroups.js.
import { threeGroups } from '../../js/models/threeGroups.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: means 28, 30, 32, n 5: 5(8)/2 = 20; deviations 1, 2, 2: 9/3 = 3; F = 20/3
  const h = threeGroups({ n: 5, a: 28, b: 30, c: 32, sa: 1, sb: 2, sc: 2 });
  near(h.B, 20, 'B', 1e-05); near(h.W, 3, 'W', 1e-05); near(h.F, 6.666666666666667, 'F', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: 4 + Math.floor(u(0, 6)), a: u(26, 34), b: u(26, 34), c: u(26, 34), sa: u(1, 3), sb: u(1, 3), sc: u(1, 3) }; let r; try { r = threeGroups(v); } catch { continue; }
    const all = [[v.a, v.sa], [v.b, v.sb], [v.c, v.sc]]; const T = all.reduce((s, [x, d]) => s + (v.n - 1) * d * d + v.n * (x - r.m) ** 2, 0); near(T, 2 * r.B + r.dw * r.W, 'sum of squares');
  }
  for (const bad of [{ n: 1, a: 28, b: 30, c: 32, sa: 1, sb: 2, sc: 2 }]) { let threw = false; try { threeGroups(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
