// Stage 3 checks for js/models/fillLayer.js.
import { fillLayer } from '../../js/models/fillLayer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 18.5 at 95%, 14, 4 m, 10 m3, 8 to 12%: 17.575; 251.0714 mm; 9.957326 m; 140 kN, 5.6 kN = 570.8461 L
  const h = fillLayer({ t: 200, gm: 18.5, gl: 14, R: 95, w: 4, V: 10, w1: 8, w2: 12 });
  near(h.tl, 251.07142857142858, 'tl', 1e-05); near(h.s, 9.957325746799432, 's', 1e-05); near(h.L, 570.8460754332314, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(100, 300), gm: u(16, 21), gl: u(12, 15.5), R: u(90, 100), w: u(3, 6), V: u(5, 15), w1: u(4, 9), w2: u(10, 16) }; let r; try { r = fillLayer(v); } catch { continue; }
    near((r.s * v.w * v.t * r.gd) / 1000, r.Wd, 'dry soil of a load in the rolled layer');
  }
  for (const bad of [{ t: 200, gm: 18.5, gl: 0, R: 95, w: 4, V: 10, w1: 8, w2: 12 }]) { let threw = false; try { fillLayer(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
