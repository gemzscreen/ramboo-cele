// Stage 3 checks for js/models/elevatorDrive.js.
import { elevatorDrive } from '../../js/models/elevatorDrive.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2000 and 1500 kg, 1.19 up: 22 and 12.93 kN; 0.8 m: 9.07 x 0.4 = 3.628; 2 m/s: 9.81/0.75 = 13.08
  const h = elevatorDrive({ m1: 2000, m2: 1500, a: 1.19, D: 0.8, v: 2, n: 75 });
  near(h.T1, 22, 'T1', 1e-05); near(h.Q, 3.628, 'Q', 1e-05); near(h.N, 13.08, 'N', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(1500, 3000), m2: u(900, 1400), a: u(0.5, 1.5), D: u(0.5, 1), v: u(1, 4), n: u(60, 90) }; let r; try { r = elevatorDrive(v); } catch { continue; }
    near((2000 * r.Q) / v.D, (v.m1 - v.m2) * 9.81 + (v.m1 + v.m2) * v.a, 'both masses');
  }
  for (const bad of [{ m1: 1500, m2: 1500, a: 1.19, D: 0.8, v: 2, n: 75 }]) { let threw = false; try { elevatorDrive(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
