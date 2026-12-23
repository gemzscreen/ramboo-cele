// Stage 3 checks for js/models/batteryResistance.js.
import { batteryResistance } from '../../js/models/batteryResistance.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12.2 V at 10 A, 11 V at 40 A: 0.04; 12.6; 315
  const h = batteryResistance({ V1: 12.2, I1: 10, V2: 11, I2: 40 });
  near(h.r, 0.04, 'r', 1e-05); near(h.E, 12.6, 'E', 1e-05); near(h.Is, 315, 'Is', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V1: u(11.8, 12.6), I1: u(2, 15), V2: u(9, 11.6), I2: u(20, 90) }; let r; try { r = batteryResistance(v); } catch { continue; }
    near(r.E - v.I2 * r.r, v.V2, 'second reading');
  }
  for (const bad of [{ V1: 12.2, I1: 10, V2: 11, I2: 10 }]) { let threw = false; try { batteryResistance(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
