// Stage 3 checks for js/models/sandOverClay.js.
import { sandOverClay } from '../../js/models/sandOverClay.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 800 kN, 2 m, 2 m, 30 kPa: 50 kPa; 185.1; 3.702; with 3: 987.2 kN
  const h = sandOverClay({ Q: 800, B: 2, z: 2, su: 30, F0: 3 });
  near(h.p, 50, 'p', 1e-05); near(h.F, 3.702, 'F', 1e-05); near(h.Qm, 987.2, 'Qm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(300, 2500), B: u(1.2, 4), z: u(0.8, 4), su: u(15, 50), F0: 3 }; let r; try { r = sandOverClay(v); } catch { continue; }
    near(sandOverClay({ ...v, Q: r.Qm }).F, v.F0, 'safety with the new load');
  }
  for (const bad of [{ Q: 800, B: 0, z: 2, su: 30, F0: 3 }]) { let threw = false; try { sandOverClay(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
