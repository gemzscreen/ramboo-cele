// Stage 3 checks for js/models/rcDoubly.js.
import { rcDoubly } from '../../js/models/rcDoubly.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 450, 65, 2945 and 982 mm², 28: 6069c² - 647700c - 38298000 = 0, c = 149.058069; fs = 338.357003; 429.929492
  const h = rcDoubly({ b: 300, d: 450, dp: 65, As: 2945, Ap: 982, fc: 28 });
  near(h.c, 149.058069, 'c', 1e-05); near(h.fs, 338.357003, 'fs', 1e-05); near(h.design, 429.929492, 'design', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(250, 400), d: u(400, 650), dp: u(55, 75), As: u(1500, 4500), Ap: u(500, 1600), fc: u(21, 35) }; let r; try { r = rcDoubly(v); } catch { continue; }
    near(r.Cc + r.Cs, r.T, 'forces balance'); near((0.003 * (r.c - v.dp)) / r.c * 200000, r.fs, 'strain'); near((0.9 * (r.T * (v.d - r.a / 2) + r.Cs * (r.a / 2 - v.dp))) / 1000, r.design, 'moments about the concrete force');
  }
  for (const bad of [{ b: 300, d: 450, dp: 460, As: 2945, Ap: 982, fc: 28 }]) { let threw = false; try { rcDoubly(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
