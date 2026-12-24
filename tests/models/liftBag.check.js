// Stage 3 checks for js/models/liftBag.js.
import { liftBag } from '../../js/models/liftBag.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2050 kg of 2050 kg/m3 at 10 m: 1 m3, 10.0552... = 9.81(1.025) kN; bag 1 m3; 201.8525 kPa; 1.992621 m3
  const h = liftBag({ M: 2050, r: 2050, h: 10 });
  near(h.W, 10.05525, 'W', 1e-05); near(h.V, 1, 'V', 1e-05); near(h.p, 201.8525, 'p', 1e-05); near(h.Vs, 1.9926209279368212, 'Vs', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(500, 6000), r: u(2200, 2500), h: u(3, 30) }; let r; try { r = liftBag(v); } catch { continue; }
    near(1.025 * 9.81 * r.V, r.W, 'push on the bag'); near(r.Vs * 101.3, r.V * r.p, 'same air');
  }
  for (const bad of [{ M: 2050, r: 1000, h: 10 }]) { let threw = false; try { liftBag(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
