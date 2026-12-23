// Stage 3 checks for js/models/springSource.js.
import { springSource } from '../../js/models/springSource.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 L/s, 120 L, 1.2, 1200 people, 2%, 2, 4 h: 1800; ln 1.5/ln 1.02 = 20.4753188; 43.2
  const h = springSource({ Q: 3, q: 120, km: 1.2, P0: 1200, r: 2, kp: 2, th: 4 });
  near(h.N, 1800, 'N', 1e-05); near(h.n, 20.4753188, 'n', 1e-05); near(h.S, 43.2, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(4, 10), q: u(80, 150), km: u(1.2, 1.5), P0: u(300, 1200), r: u(1, 3), kp: u(1.5, 2.5), th: u(2, 5) }; let r; try { r = springSource(v); } catch { continue; }
    near(v.P0 * (1 + v.r / 100) ** r.n * v.q * v.km, 86400 * v.Q, 'use on the largest day'); near(r.S * 1000, v.th * 3600 * (v.kp * v.Q - v.Q), 'busy hours');
  }
  for (const bad of [{ Q: 1, q: 120, km: 1.2, P0: 1200, r: 2, kp: 2, th: 4 }]) { let threw = false; try { springSource(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
