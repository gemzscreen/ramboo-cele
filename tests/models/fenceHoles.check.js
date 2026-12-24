// Stage 3 checks for js/models/fenceHoles.js.
import { fenceHoles } from '../../js/models/fenceHoles.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30 m, posts every 3 m: 11 posts; 300 and 100 mm, 1 m: 0.02 pi each; 0.6911504
  const h = fenceHoles({ L: 30, s: 3, d: 300, p: 100, h: 1 });
  near(h.n, 11, 'n', 1e-05); near(h.V, 0.6911503837897545, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: 3 * (5 + Math.floor(u(0, 60))), s: 3, d: u(200, 400), p: u(40, 120), h: u(0.5, 1.2) }; let r; try { r = fenceHoles(v); } catch { continue; }
    near(((v.L / v.s) * r.one) + r.one, r.V, 'one post more than spans');
  }
  for (const bad of [{ L: 30, s: 7, d: 300, p: 100, h: 1 }]) { let threw = false; try { fenceHoles(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
