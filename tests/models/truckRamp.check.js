// Stage 3 checks for js/models/truckRamp.js.
import { truckRamp } from '../../js/models/truckRamp.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 127 km/h, 25%: 127^2/63.5 = 254
  const h = truckRamp({ V: 127, R: 15, G: 10 });
  near(h.L, 254, 'L', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { V: u(80, 150), R: u(10, 25), G: u(4, 15) }; let r; try { r = truckRamp(v); } catch { continue; }
    near((v.V / 3.6) ** 2 / 2, (r.L * 9.81 * (v.R + v.G)) / 100, 'energy', 2e-3);
  }
  for (const bad of [{ V: 100, R: 0, G: 10 }]) { let threw = false; try { truckRamp(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
