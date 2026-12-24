// Stage 3 checks for js/models/hotCore.js.
import { hotCore } from '../../js/models/hotCore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360 kg, 300 kJ/kg, 1.0, 2400, 70: 45 degrees; 25 degrees
  const h = hotCore({ C: 360, H: 300, c: 1, m: 2400, Tm: 70 });
  near(h.dT, 45, 'dT', 1e-05); near(h.Tp, 25, 'Tp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { C: u(280, 420), H: u(220, 350), c: u(0.95, 1.1), m: u(2300, 2450), Tm: u(68, 75) }; let r; try { r = hotCore(v); } catch { continue; }
    near(v.m * v.c * (v.Tm - r.Tp), v.C * v.H, 'heat in one cubic metre');
  }
  for (const bad of [{ C: 900, H: 400, c: 1, m: 2400, Tm: 70 }]) { let threw = false; try { hotCore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
