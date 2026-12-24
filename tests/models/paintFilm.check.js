// Stage 3 checks for js/models/paintFilm.js.
import { paintFilm } from '../../js/models/paintFilm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 m2 at 100: 10 L; 50%: 20 L; a fifth lost: 25 L
  const h = paintFilm({ A: 100, d: 100, s: 50, w: 20 });
  near(h.wet, 20, 'wet', 1e-05); near(h.t, 200, 't', 1e-05); near(h.V, 25, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(100, 1000), d: u(60, 250), s: u(40, 80), w: u(10, 40) }; let r; try { r = paintFilm(v); } catch { continue; }
    near((r.V * (100 - v.w) * v.s) / 1e4 / v.A, v.d / 1000, 'back to the film');
  }
  for (const bad of [{ A: 100, d: 100, s: 50, w: 100 }]) { let threw = false; try { paintFilm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
