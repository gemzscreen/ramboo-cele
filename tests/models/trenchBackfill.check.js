// Stage 3 checks for js/models/trenchBackfill.js.
import { trenchBackfill } from '../../js/models/trenchBackfill.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m, 1 by 2 m, 0.2, 0.6, 25 and 10 percent: 200; 180 - 28.2743 = 151.7257; 168.584; 31.416(1.25) = 39.27
  const h = trenchBackfill({ L: 100, b: 1, h: 2, t: 0.2, D: 0.6, s: 25, k: 10 });
  near(h.dig, 200, 'dig', 1e-05); near(h.fill, 151.72566611769187, 'fill', 1e-05); near(h.left, 39.26990816987239, 'left', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(50, 200), b: u(1, 1.6), h: u(1.6, 2.6), t: u(0.1, 0.25), D: u(0.4, 0.9), s: u(15, 35), k: u(0, 10) }; let r; try { r = trenchBackfill(v); } catch { continue; }
    near(r.left / (1 + v.s / 100) + r.need, r.dig, 'soil balance'); near(r.need * (1 - v.k / 100) / v.L + (Math.PI * v.D ** 2) / 4 + v.b * v.t, v.b * v.h, 'section');
  }
  for (const bad of [{ L: 100, b: 1, h: 2, t: 0.2, D: 1.6, s: 25, k: 10 }]) { let threw = false; try { trenchBackfill(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
