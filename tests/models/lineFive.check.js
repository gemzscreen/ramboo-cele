// Stage 3 checks for js/models/lineFive.js.
import { lineFive } from '../../js/models/lineFive.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2, 3, 5, 6, 9: Sxy = -4 - 3 + 6 + 18 = 17, b 1.7, a = 5 - 5.1 = -0.1; Syy 30, r = 17/sqrt(300) = 0.981495458; sse = 30 - 28.9 = 1.1
  const h = lineFive({ p1: 2, p2: 3, p3: 5, p4: 6, p5: 9 });
  near(h.b, 1.7, 'b', 1e-05); near(h.a, -0.1, 'a', 1e-05); near(h.r, 0.981495458, 'r', 1e-05); near(h.sse, 1.1, 'sse', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { p1: u(0, 10), p2: u(0, 10), p3: u(0, 10), p4: u(0, 10), p5: u(0, 10) }; let r; try { r = lineFive(v); } catch { continue; }
    const e = r.ys.map((y, i) => y - r.at(i + 1)); near(e.reduce((s, x) => s + x, 0), 0, 'errors add up to zero'); near(e.reduce((s, x, i) => s + x * (i + 1), 0), 0, 'errors against x'); const moved = r.ys.reduce((s, y, i) => s + (y - r.at(i + 1) - 0.01 * (i - 1)) ** 2, 0); if (moved <= r.sse) failures.push('another line fits better');
  }
  for (const bad of [{ p1: 2, p2: 3, p3: 5, p4: 6, p5: NaN }]) { let threw = false; try { lineFive(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
