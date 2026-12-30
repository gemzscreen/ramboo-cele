// Stage 3 checks for js/models/cableHeldGate.js.
import { cableHeldGate } from '../../js/models/cableHeldGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2 m by 4 m, 3 m of water, 60 degrees, 60 kN: 88.29; 88.29(1)/(4 x 0.5) = 44.145; cbrt(720/19.62) = 3.32322
  const h = cableHeldGate({ b: 2, h: 4, y: 3, t: 60, S: 60 });
  near(h.F, 88.29, 'F', 1e-05); near(h.T, 44.145, 'T', 1e-05); near(h.Y, 3.323108320217947, 'Y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(1, 5), h: u(3, 6), y: u(1, 3), t: u(10, 60), S: u(20, 200) }; let r; try { r = cableHeldGate(v); } catch { continue; }
    const at = r.Y <= v.h ? cableHeldGate({ ...v, y: r.Y }).T : v.S; near(at, v.S, 'tension at the greatest depth'); let M = 0; for (let i = 0; i < 400; i++) { const z = ((i + 0.5) * v.y) / 400; M += 9.81 * z * v.b * (v.y - z) * (v.y / 400); } near(M, r.T * r.c * v.h, 'moment about the hinge', 1e-4);
  }
  for (const bad of [{ b: 2, h: 4, y: 3, t: 95, S: 60 }]) { let threw = false; try { cableHeldGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
