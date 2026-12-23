// Stage 3 checks for js/models/rollerOutput.js.
import { rollerOutput } from '../../js/models/rollerOutput.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.8 m, 5 km/h, 200 mm, 6 passes, 80 percent: 7200 m2; 240
  const h = rollerOutput({ W: 1.8, S: 5, t: 200, N: 6, E: 80 });
  near(h.A, 7200, 'A', 1e-05); near(h.Q, 240, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(1.2, 2.4), S: u(3, 8), t: u(100, 300), N: u(4, 12), E: u(60, 90) }; let r; try { r = rollerOutput(v); } catch { continue; }
    const hours = (1000 * v.N) / (1000 * v.S * v.W * (v.t / 1000) * (v.E / 100)); near(1000 / hours, r.Q, 'time for 1000 m3');
  }
  for (const bad of [{ W: 1.8, S: 5, t: 200, N: 0, E: 80 }]) { let threw = false; try { rollerOutput(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
