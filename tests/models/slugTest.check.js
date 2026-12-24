// Stage 3 checks for js/models/slugTest.js.
import { slugTest } from '../../js/models/slugTest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 and 100 mm, 1.5 m: ln 30; 80 to 40 cm in 10 min: 10/ln 2
  const h = slugTest({ d: 50, D: 100, L: 1.5, h0: 80, h: 40, t: 10 });
  near(h.T, 14.426950408889635, 'T', 1e-05); near(h.k, 0.8185869359815942, 'k', 1e-05); near(h.t9, 33.21928094887363, 't9', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(30, 60), D: u(70, 150), L: u(1, 3), h0: u(50, 150), h: u(10, 40), t: u(3, 60) }; let r; try { r = slugTest(v); } catch { continue; }
    near(v.h0 * Math.exp(-v.t / r.T), v.h, 'fall'); near((r.k * 1e-6 * 2 * Math.PI * v.L * (v.h0 / 100)) / r.lg, (Math.PI * (v.d / 2000) ** 2 * (v.h0 / 100)) / (60 * r.T), 'flow at the start');
  }
  for (const bad of [{ d: 50, D: 100, L: 1.5, h0: 80, h: 90, t: 10 }]) { let threw = false; try { slugTest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
