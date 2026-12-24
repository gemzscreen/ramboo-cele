// Stage 3 checks for js/models/forkliftTip.js.
import { forkliftTip } from '../../js/models/forkliftTip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 and 18 kN, 2, 1.2 and 1 m, heights 0.7 and 2 m: 30/2 = 15; 48; 9.81(30)/64 = 4.598438
  const h = forkliftTip({ W: 40, P: 18, L: 2, b: 1.2, a: 1, ht: 0.7, hp: 2 });
  near(h.Rr, 15, 'Rr', 1e-05); near(h.Pm, 48, 'Pm', 1e-05); near(h.d, 4.5984375, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(30, 60), P: u(5, 25), L: u(1.6, 2.2), b: u(0.8, 1.4), a: u(0.8, 1.4), ht: u(0.5, 1), hp: u(1, 3) }; let r; try { r = forkliftTip(v); } catch { continue; }
    near(r.Rf * v.b - r.Rr * (v.L - v.b) - v.P * (v.b + v.a), 0, 'moments about the center of the truck'); near(v.W * (v.b - (r.d / 9.81) * v.ht), v.P * (v.a + (r.d / 9.81) * v.hp), 'braking');
  }
  for (const bad of [{ W: 40, P: 60, L: 2, b: 1.2, a: 1, ht: 0.7, hp: 2 }]) { let threw = false; try { forkliftTip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
