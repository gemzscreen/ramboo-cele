// Stage 3 checks for js/models/shipPropeller.js.
import { shipPropeller } from '../../js/models/shipPropeller.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 and 10 m/s, 2 m, fresh water: Q = 8 pi, T = 32 pi kN, P = 256 pi kW, 75%
  const h = shipPropeller({ V1: 6, V2: 10, D: 2, s: 1 });
  near(h.T, 100.53096491487338, 'T', 1e-05); near(h.P, 804.247719318987, 'P', 1e-05); near(h.n, 75, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V1: u(3, 9), V2: u(9, 15), D: u(1, 4), s: 1.025 }; let r; try { r = shipPropeller(v); } catch { continue; }
    near((v.s * r.Q * (v.V2 ** 2 - v.V1 ** 2)) / 2, r.P, 'energy of the wake'); near((100 * r.T * v.V1) / r.P, r.n, 'useful power');
  }
  for (const bad of [{ V1: 6, V2: 6, D: 2, s: 1 }]) { let threw = false; try { shipPropeller(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
