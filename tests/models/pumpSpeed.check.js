// Stage 3 checks for js/models/pumpSpeed.js.
import { pumpSpeed } from '../../js/models/pumpSpeed.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1500 to 1200, 50 L/s, 40 m, 75 percent: 40; 25.6; 26.16(0.512) = 13.3939
  const h = pumpSpeed({ N1: 1500, N2: 1200, Q: 50, H: 40, e: 75 });
  near(h.Q2, 40, 'Q2', 1e-05); near(h.H2, 25.6, 'H2', 1e-05); near(h.P2, 13.39392, 'P2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N1: u(1000, 1800), N2: u(700, 2000), Q: u(10, 200), H: u(10, 60), e: u(60, 85) }; let r; try { r = pumpSpeed(v); } catch { continue; }
    near((9.81 * (r.Q2 / 1000) * r.H2) / (v.e / 100), r.P2, 'power from the new flow and head');
  }
  for (const bad of [{ N1: 0, N2: 1200, Q: 50, H: 40, e: 75 }]) { let threw = false; try { pumpSpeed(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
