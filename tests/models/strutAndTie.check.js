// Stage 3 checks for js/models/strutAndTie.js.
import { strutAndTie } from '../../js/models/strutAndTie.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1200 kN, 1600 by 1200: 3-4-5: T = 800, F = 1000; 800 000/300 = 2666.67; 0.85(0.75)(32) = 20.4; 1 000 000/(0.75 x 20.4 x 500)
  const h = strutAndTie({ P: 1200, l: 3200, z: 1200, b: 500, fc: 32, fy: 400 });
  near(h.T, 800, 'T', 1e-05); near(h.As, 2666.6666666666665, 'As', 1e-05); near(h.ws, 130.718954248366, 'ws', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(500, 3000), l: u(2000, 4500), z: u(700, 2000), b: u(300, 600), fc: u(21, 42), fy: 414 }; let r; try { r = strutAndTie(v); } catch { continue; }
    near((r.T * v.z) / 1000, (v.P * v.l) / 4000, 'moment in the middle'); near(Math.hypot(r.T, v.P / 2), r.F, 'joint at the support');
  }
  for (const bad of [{ P: 0, l: 3200, z: 1200, b: 500, fc: 32, fy: 400 }]) { let threw = false; try { strutAndTie(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
