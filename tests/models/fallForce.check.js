// Stage 3 checks for js/models/fallForce.js.
import { fallForce } from '../../js/models/fallForce.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 90 kg, 1.5 and 1.0 m: 0.8829(2.5) = 2.20725 kN
  const h = fallForce({ m: 90, h: 1.5, d: 1 });
  near(h.F, 2.20725, 'F', 1e-05); near(h.W, 0.8829, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(50, 140), h: u(0.5, 2), d: u(0.4, 1.4) }; let r; try { r = fallForce(v); } catch { continue; }
    near(r.F, r.W + (v.m * r.v * r.v) / (2 * v.d) / 1000, 'weight and deceleration');
  }
  for (const bad of [{ m: 90, h: 1.5, d: 0 }]) { let threw = false; try { fallForce(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
