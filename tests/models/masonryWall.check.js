// Stage 3 checks for js/models/masonryWall.js.
import { masonryWall } from '../../js/models/masonryWall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 3.5 m, 12 MPa: r 57.7350269; ratio 60.6217783; factor 0.8125; Fa 2.4375; P 487.5
  const h = masonryWall({ t: 200, h: 3.5, fm: 12 });
  near(h.ratio, 60.6217783, 'ratio', 1e-05); near(h.Fa, 2.4375, 'Fa', 1e-05); near(h.P, 487.5, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(140, 300), h: u(2, 4), fm: u(8, 20) }; let r; try { r = masonryWall(v); } catch { continue; }
    near(12 * ((1000 * v.h) / v.t) ** 2, r.ratio ** 2, 'radius of gyration'); near(r.Fa + 0.25 * v.fm * (r.ratio / 140) ** 2, v.fm / 4, 'formula');
  }
  for (const bad of [{ t: 100, h: 4, fm: 12 }]) { let threw = false; try { masonryWall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
