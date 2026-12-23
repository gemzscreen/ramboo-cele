// Stage 3 checks for js/models/broadCrest.js.
import { broadCrest } from '../../js/models/broadCrest.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m, 0.6 m: 0.4; sqrt 3.924 = 1.98090888; 2.37709066; double: 0.6(2^(2/3)) = 0.952440631
  const h = broadCrest({ L: 3, H: 0.6, Q2: 4.75418131 });
  near(h.yc, 0.4, 'yc', 1e-6); near(h.Q, 2.37709066, 'Q', 1e-6); near(h.H2, 0.952440631, 'H2', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1, 10), H: u(0.2, 1.5), Q2: u(0.5, 20) }; let r; try { r = broadCrest(v); } catch { continue; }
    near(broadCrest({ ...v, H: r.H2 }).Q, v.Q2, 'level and flow'); near(r.yc + r.V ** 2 / 19.62, v.H, 'energy');
  }
  for (const bad of [{ L: 3, H: 0, Q2: 4 }]) { let threw = false; try { broadCrest(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
