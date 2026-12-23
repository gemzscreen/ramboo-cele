// Stage 3 checks for js/models/pumpSystem.js.
import { pumpSystem } from '../../js/models/pumpSystem.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: z 15, K 0.006, full speed: Q = sqrt(25/0.01) = 50; H = 15 + 15 = 30; 9.81(0.05)(30) = 14.715
  const h = pumpSystem({ z: 15, K: 0.006, s: 100 });
  near(h.Q, 50, 'Q', 1e-05); near(h.H, 30, 'H', 1e-05); near(h.friction, 15, 'friction', 1e-05); near(h.power, 14.715, 'power', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { z: u(0, 20), K: u(0.0005, 0.02), s: u(75, 110) }; let r; try { r = pumpSystem(v); } catch { continue; }
    if (r.Q > 0) { near(r.pump(r.Q), r.H, 'on the pump curve'); near(r.system(r.Q), r.H, 'on the system curve'); }
    // Affinity: at half the speed, half the flow and a quarter of the head lie on the curve.
    const half = pumpSystem({ ...v, s: v.s / 2 }); near(half.pump(20), r.pump(40) / 4, 'affinity');
  }
  for (const bad of [{ z: 15, K: 0.006, s: 0 }]) { let threw = false; try { pumpSystem(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
