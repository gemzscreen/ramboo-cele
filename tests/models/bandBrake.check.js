// Stage 3 checks for js/models/bandBrake.js.
import { bandBrake } from '../../js/models/bandBrake.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 N m, 400 mm, 240 deg, 0.25: k = e^1.047198 = 2.849654; 3000/1.849654 = 1621.925; 4621.925; 100/700: 231.7036; 660.2750
  const h = bandBrake({ T: 600, D: 400, beta: 240, mu: 0.25, a: 100, L: 700 });
  near(h.T2, 1621.9250459004568, 'T2', 1e-05); near(h.P, 231.70357798577953, 'P', 1e-05); near(h.P2, 660.2750065572081, 'P2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(100, 1500), D: u(250, 800), beta: u(190, 260), mu: u(0.15, 0.4), a: u(50, 150), L: u(400, 1000) }; let r; try { r = bandBrake(v); } catch { continue; }
    near(((r.T1 - r.T2) * v.D) / 2000, v.T, 'torque'); near(r.P2 / r.P, r.k, 'the other way round');
  }
  for (const bad of [{ T: 600, D: 400, beta: 240, mu: 0, a: 100, L: 700 }]) { let threw = false; try { bandBrake(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
