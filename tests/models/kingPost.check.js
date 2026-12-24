// Stage 3 checks for js/models/kingPost.js.
import { kingPost } from '../../js/models/kingPost.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 and 0.8 m, 10 kN/m, 150 x 250: 37.5; N = 37.5(6)/3.2 = 70.3125; T = hypot(18.75, 70.3125) = 72.7696; M 11.25; 1.875 + 7.2 = 9.075
  const h = kingPost({ L: 6, a: 0.8, w: 10, b: 150, d: 250 });
  near(h.R, 37.5, 'R', 1e-05); near(h.T, 72.76956888871887, 'T', 1e-05); near(h.s, 9.075, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 9), a: u(0.5, 1.5), w: u(4, 20), b: u(100, 250), d: u(200, 400) }; let r; try { r = kingPost(v); } catch { continue; }
    near((v.w * v.L * v.L) / 8 - (r.R * v.L) / 4, -r.M, 'moment of a simple beam with the push of the post'); near((r.N * v.a), (r.R * v.L) / 4, 'joint at the foot of the post');
  }
  for (const bad of [{ L: 6, a: 0, w: 10, b: 150, d: 250 }]) { let threw = false; try { kingPost(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
