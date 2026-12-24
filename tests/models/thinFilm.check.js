// Stage 3 checks for js/models/thinFilm.js.
import { thinFilm } from '../../js/models/thinFilm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 5 mm, 1 m/min: 0.5 mm/min; 2000 pi L
  const h = thinFilm({ r: 20, h: 5, s: 1 });
  near(h.d, 0.5, 'd', 1e-05); near(h.V, 6283.185307179586, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { r: u(5, 60), h: u(1, 10), s: u(0.2, 3) }; let r; try { r = thinFilm(v); } catch { continue; }
    const e = 1e-5; near((v.h - (v.h * v.r ** 2) / (v.r + v.s * e) ** 2) / e, r.d, 'tiny step', 1e-4);
  }
  for (const bad of [{ r: 0, h: 5, s: 1 }]) { let threw = false; try { thinFilm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
