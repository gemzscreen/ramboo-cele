// Stage 3 checks for js/models/plateWithHole.js.
import { plateWithHole } from '../../js/models/plateWithHole.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 x 300, hole 100 at 200: hole 7853.98163; A = 52146.0184; ybar = (9e6 - 1570796.33)/52146.0184 = 142.469243; Ibase = (1.8e9 - 4908738.5 - 314159265)/1e6 = 1480.932; Ic = 422.5031
  const h = plateWithHole({ b: 200, h: 300, d: 100, y: 200 });
  near(h.ybar, 142.469243, 'ybar', 1e-05); near(h.Ibase, 1480.931996, 'Ibase', 1e-05); near(h.Ic, 422.503, 'Ic', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(150, 400), h: u(250, 500), d: u(40, 120), y: u(70, 180) }; let r; try { r = plateWithHole(v); } catch { continue; }
    // Thin level strips.
    const N = 4000; let A = 0; let S = 0; let I = 0; for (let j = 0; j < N; j++) { const q = ((j + 0.5) * v.h) / N; const t = (v.d / 2) ** 2 - (q - v.y) ** 2; const w = (v.b - (t > 0 ? 2 * Math.sqrt(t) : 0)) * (v.h / N); A += w; S += w * q; I += w * q * q; }
    near(S / A, r.ybar, 'centroid by strips', 1e-4); near(I / 1e6, r.Ibase, 'inertia by strips', 1e-4);
  }
  for (const bad of [{ b: 200, h: 300, d: 100, y: 280 }]) { let threw = false; try { plateWithHole(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
