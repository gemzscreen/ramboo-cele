// Stage 3 checks for js/models/threeBeams.js.
import { threeBeams } from '../../js/models/threeBeams.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500, 300, 100 kN, 200 and 90 mm, 2000 kN, 200 and 80: 40 and 9; 0.45 + (8/9)(0.2 + 0.1125) = 0.727778; 0.3 + (8/9)(0.6125) = 0.844444
  const h = threeBeams({ R1: 500, R2: 300, R3: 100, e1: 200, e2: 90, N: 2000, X: 200, Y: 80 });
  near(h.Mx, 40, 'Mx', 1e-05); near(h.I, 0.7277777777777779, 'I', 1e-05); near(h.I2, 0.8444444444444446, 'I2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R1: u(300, 700), R2: u(50, 300), R3: u(50, 200), e1: u(150, 300), e2: u(60, 120), N: u(1200, 3000), X: u(150, 500), Y: u(60, 250) }; let r; try { r = threeBeams(v); } catch { continue; }
    const full = threeBeams({ ...v, R2: v.R1 }); near(full.Mx, 0, 'equal beams bend nothing'); near(r.Mx2 - r.Mx, (v.R2 * v.e1) / 1000, 'moment that beam 2 took away');
  }
  for (const bad of [{ R1: 300, R2: 500, R3: 100, e1: 200, e2: 90, N: 2000, X: 200, Y: 80 }]) { let threw = false; try { threeBeams(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
