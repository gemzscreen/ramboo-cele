// Stage 3 checks for js/models/radiantHeat.js.
import { radiantHeat } from '../../js/models/radiantHeat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.0, 10 m^2, 227 and 27 degrees: 5.67e-10(6.25e10 - 0.81e10) = 30.8448 kW
  const h = radiantHeat({ e: 1, A: 10, T1: 227, T2: 27 });
  near(h.K1, 500, 'K1', 1e-05); near(h.Q, 30.8448, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { e: u(0.5, 1), A: u(2, 40), T1: u(100, 400), T2: u(20, 40) }; let r; try { r = radiantHeat(v); } catch { continue; }
    const h = 5.67e-11 * v.e * (r.K1 + r.K2) * (r.K1 ** 2 + r.K2 ** 2); near(h * v.A * (v.T1 - v.T2), r.Q, 'by a heat transfer coefficient');
  }
  for (const bad of [{ e: 1, A: 10, T1: 27, T2: 27 }]) { let threw = false; try { radiantHeat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
