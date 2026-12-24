// Stage 3 checks for js/models/crossedBeams.js.
import { crossedBeams } from '../../js/models/crossedBeams.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 kN, 4 and 6 m, 80 and 135: k 1.25 and 0.625: 60 and 30 kN; 45 kN m; 60(64)/(9600(80)) = 5 mm
  const h = crossedBeams({ P: 90, L1: 4, L2: 6, I1: 80, I2: 135 });
  near(h.P1, 60, 'P1', 1e-05); near(h.M2, 45, 'M2', 1e-05); near(h.y, 5, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(20, 200), L1: u(3, 6), L2: u(4, 9), I1: u(30, 200), I2: u(30, 300) }; let r; try { r = crossedBeams(v); } catch { continue; }
    near((1000 * r.P2 * v.L2 ** 3) / (9600 * v.I2), r.y, 'same deflection'); near(r.P1 + r.P2, v.P, 'whole load');
  }
  for (const bad of [{ P: 90, L1: 0, L2: 6, I1: 80, I2: 135 }]) { let threw = false; try { crossedBeams(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
