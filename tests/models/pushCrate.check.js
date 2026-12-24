// Stage 3 checks for js/models/pushCrate.js.
import { pushCrate } from '../../js/models/pushCrate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 kN, 0.8 m, 0.4: slides at 0.8 kN, tips at 0.8/(2(0.5))(2) = 1.6 when pushed at 0.5 m; limit 1 m; x = 0.4 - 0.2
  const h = pushCrate({ y: 0.5, b: 0.8, h: 2, f: 0.4, W: 2 });
  near(h.slide, 0.8, 'slide', 1e-05); near(h.tip, 1.6, 'tip', 1e-05); near(h.top, 1, 'top', 1e-05); near(h.x, 0.2, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { y: u(0.2, 2), b: u(0.4, 1.5), h: 2, f: u(0.1, 0.8), W: u(1, 5) }; let r; try { r = pushCrate(v); } catch { continue; }
    near(r.P * v.y + v.W * r.x, (v.W * v.b) / 2, 'moments'); if (r.tips !== v.y > r.top) failures.push('limit height');
  }
  for (const bad of [{ y: 3, b: 0.8, h: 2, f: 0.4, W: 2 }]) { let threw = false; try { pushCrate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
