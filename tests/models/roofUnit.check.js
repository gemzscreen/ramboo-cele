// Stage 3 checks for js/models/roofUnit.js.
import { roofUnit } from '../../js/models/roofUnit.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 kN on the roof, 1, 3, 1, 0.44: (0.44/3)(4)(50) = 29.33333; ground 0.7(0.44)(50) = 15.4; z = 1.5, B = 1: (44 - 22.5)/2 = 10.75
  const h = roofUnit({ W: 50, ap: 1, Rp: 3, Ip: 1, Ca: 0.44, hx: 12, hr: 12, z: 1.5, B: 1 });
  near(h.F, 29.333333333333332, 'F', 1e-05); near(h.Fg, 15.4, 'Fg', 1e-05); near(h.T, 10.75, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(10, 80), ap: 1, Rp: 3, Ip: u(1, 1.5), Ca: u(0.3, 0.6), hx: u(3, 20), hr: 20, z: u(0.8, 2), B: u(0.8, 2) }; let r; try { r = roofUnit(v); } catch { continue; }
    near(2 * r.T * v.B + 0.45 * v.W * v.B, r.F * v.z, 'moments about the other row'); if (r.F < 0.7 * v.Ca * v.Ip * v.W - 1e-9) failures.push('least force');
  }
  for (const bad of [{ W: 50, ap: 1, Rp: 3, Ip: 1, Ca: 0.44, hx: 13, hr: 12, z: 1.5, B: 1 }]) { let threw = false; try { roofUnit(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
