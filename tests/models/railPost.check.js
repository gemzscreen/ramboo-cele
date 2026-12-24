// Stage 3 checks for js/models/railPost.js.
import { railPost } from '../../js/models/railPost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.75 kN/m, 1.1 m, 1.6 m: 1.32 kN m; 60 and 50 mm: S = pi(12.96 - 6.25)10^6/1920 = 10 979.21 mm3; 110 mm: 6 kN
  const h = railPost({ q: 0.75, H: 1.1, s: 1.6, D: 60, t: 5, z: 110 });
  near(h.M, 1.32, 'M', 1e-05); near(h.f, 120.2272094700744, 'f', 1e-05); near(h.T, 6, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(0.5, 1.5), H: u(0.9, 1.2), s: u(1, 2), D: u(48, 76), t: u(3, 6), z: u(80, 140) }; let r; try { r = railPost(v); } catch { continue; }
    near((2 * r.T * v.z) / 1000, r.M, 'bolts hold the moment');
  }
  for (const bad of [{ q: 0.75, H: 1.1, s: 1.6, D: 60, t: 30, z: 110 }]) { let threw = false; try { railPost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
