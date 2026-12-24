// Stage 3 checks for js/models/slidingChain.js.
import { slidingChain } from '../../js/models/slidingChain.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 9.81 m with 5.886 m (0.6) hanging: acosh(5/3) = ln 3 = 1.098612 s; v = 9.81 x 0.8 = 7.848
  const h = slidingChain({ L: 9.81, x0: 5.886 });
  near(h.t, 1.0986122886681098, 't', 1e-05); near(h.v, 7.848, 'v', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(1, 10), x0: u(0.1, 0.9) }; let r; try { r = slidingChain(v); } catch { continue; }
    const w = Math.sqrt(9.81 / v.L); near(v.x0 * Math.cosh(w * r.t), v.L, 'whole chain hangs'); near(v.x0 * w * Math.sinh(w * r.t), r.v, 'speed from energy');
  }
  for (const bad of [{ L: 2, x0: 2 }]) { let threw = false; try { slidingChain(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
