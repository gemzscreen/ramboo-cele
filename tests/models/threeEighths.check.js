// Stage 3 checks for js/models/threeEighths.js.
import { threeEighths } from '../../js/models/threeEighths.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m; 2, 3, 4, 5: 12(28)/8 = 42 (exact for a line)
  const h = threeEighths({ L: 12, y0: 2, y1: 3, y2: 4, y3: 5 });
  near(h.A, 42, 'A', 1e-05); near(h.trap, 42, 'trap', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 60), y0: u(1, 5), y1: u(3, 9), y2: u(3, 9), y3: u(1, 5) }; let r; try { r = threeEighths(v); } catch { continue; }
    const f = (t) => 1 + t + 2 * t * t + 3 * t ** 3; near(threeEighths({ L: v.L, y0: f(0), y1: f(v.L / 3), y2: f((2 * v.L) / 3), y3: f(v.L) }).A, v.L + v.L ** 2 / 2 + (2 * v.L ** 3) / 3 + (3 * v.L ** 4) / 4, 'exact for a cubic');
  }
  for (const bad of [{ L: 0, y0: 2, y1: 3, y2: 4, y3: 5 }]) { let threw = false; try { threeEighths(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
