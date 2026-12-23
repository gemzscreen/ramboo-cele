// Stage 3 checks for js/models/rollingBall.js.
import { rollingBall } from '../../js/models/rollingBall.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3.6 m at 30°: h 1.8; sqrt(25.2257143) = 5.02252071
  const h = rollingBall({ s: 3.6, th: 30 });
  near(h.v, 5.02252071, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s: u(1, 10), th: u(5, 40) }; let r; try { r = rollingBall(v); } catch { continue; }
    near(0.5 * r.v ** 2 + 0.5 * 0.4 * r.v ** 2, 9.81 * r.h, 'energy for each kg'); const a = (5 * 9.81 * Math.sin((v.th * Math.PI) / 180)) / 7; near(Math.sqrt(2 * a * v.s), r.v, 'from the acceleration');
  }
  for (const bad of [{ s: 3.6, th: 0 }]) { let threw = false; try { rollingBall(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
