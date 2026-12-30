// Stage 3 checks for js/models/shorePosts.js.
import { shorePosts } from '../../js/models/shorePosts.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 mm, 1.2 m, 12 kN: 7.9; 1.26582
  const h = shorePosts({ t: 200, a: 1.2, N: 12 });
  near(h.w, 7.9, 'w', 1e-05); near(h.b, 1.2658227848101264, 'b', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(100, 400), a: u(0.6, 2), N: u(6, 40) }; let r; try { r = shorePosts(v); } catch { continue; }
    near(r.w * v.a * r.b, v.N, 'load on one post');
  }
  for (const bad of [{ t: 200, a: 0, N: 12 }]) { let threw = false; try { shorePosts(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
