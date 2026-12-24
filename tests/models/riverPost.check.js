// Stage 3 checks for js/models/riverPost.js.
import { riverPost } from '../../js/models/riverPost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 m, 0.64, 3 m, 300 cm2: 4.8 m, 38.68219 deg, 294.3(0.96) = 282.528
  const h = riverPost({ L: 6, h: 3, s: 0.64, A: 300 });
  near(h.hs, 4.8, 'hs', 1e-05); near(h.q, 38.68218745348944, 'q', 1e-05); near(h.T, 282.528, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(3, 9), h: u(0.3, 9), s: u(0.3, 0.95), A: u(80, 500) }; let r; try { r = riverPost(v); } catch { continue; }
    if (!r.up) near(r.wet * r.wet, v.s * v.L * v.L, 'moments about the hinge'); else if (v.h < v.L && r.wet * r.wet < v.s * v.L * v.L - 1e-9) failures.push('upright too early'); near(r.T + 0.981 * v.A * v.s * v.L, 0.981 * v.A * r.wet, 'forces');
  }
  for (const bad of [{ L: 6, h: 3, s: 1.2, A: 300 }]) { let threw = false; try { riverPost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
