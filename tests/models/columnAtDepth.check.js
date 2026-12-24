// Stage 3 checks for js/models/columnAtDepth.js.
import { columnAtDepth } from '../../js/models/columnAtDepth.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 x 500, 60, 1500 each, 28, c 300: fs = 280; Cc 2427.6, Cs 586.8, T 420; Pn 2594.4; Mn = 297.381 + 191.292 = 488.673
  const h = columnAtDepth({ b: 400, h: 500, dp: 60, As: 1500, fc: 28, c: 300 });
  near(h.fs, 280, 'fs', 1e-05); near(h.Pn, 2594.4, 'Pn', 1e-05); near(h.Mn, 488.673, 'Mn', 1e-05); near(h.e, 188.35684551, 'e', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 600), h: u(400, 700), dp: u(55, 75), As: u(800, 3000), fc: u(21, 28), c: u(200, 500) }; let r; try { r = columnAtDepth(v); } catch { continue; }
    near(r.Cc * (r.d - r.a / 2) + r.Cs * (r.d - v.dp), r.Pn * (r.e + v.h / 2 - v.dp), 'moments about the far bars'); near((0.003 * (r.d - v.c)) / v.c * 200000 >= 415 ? 415 : (0.003 * (r.d - v.c)) / v.c * 200000, r.fs, 'strain');
  }
  for (const bad of [{ b: 400, h: 500, dp: 60, As: 1500, fc: 28, c: 450 }]) { let threw = false; try { columnAtDepth(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
