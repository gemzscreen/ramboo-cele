// Stage 3 checks for js/models/gateAndJump.js.
import { gateAndJump } from '../../js/models/gateAndJump.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 m and 0.8196721 m: jet 0.5; q 3.5514585; F 21.897321; y3 2.0315252; loss 1.5315252^3/4.0630504 = 0.8841368; energy 0.5 + 2.5714286 = 3.0714286, 28.785849 percent
  const h = gateAndJump({ y1: 3, w: 0.819672131 });
  near(h.q, 3.5514585, 'q', 1e-5); near(h.F, 21.897321, 'F', 1e-5); near(h.y3, 2.0315252, 'y3', 1e-5); near(h.loss, 0.8841373, 'loss', 1e-5); near(h.part, 28.785865, 'part', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { y1: u(1, 5), w: u(0.1, 0.6) }; let r; try { r = gateAndJump(v); } catch { continue; }
    const E = (y, q) => y + (q / y) ** 2 / 19.62; near(E(v.y1, r.q), E(r.y2, r.q), 'energy at the gate'); near(E(r.y2, r.q) - E(r.y3, r.q), r.loss, 'energy over the jump'); near(r.y2 ** 2 / 2 + r.q ** 2 / (9.81 * r.y2), r.y3 ** 2 / 2 + r.q ** 2 / (9.81 * r.y3), 'momentum over the jump');
  }
  for (const bad of [{ y1: 3, w: 2.5 }]) { let threw = false; try { gateAndJump(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
