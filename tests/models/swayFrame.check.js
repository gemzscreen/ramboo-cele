// Stage 3 checks for js/models/swayFrame.js.
import { swayFrame } from '../../js/models/swayFrame.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 4 m, 60 kN, both 100: k 1; 120(4/7) = 68.571429; 120(3/7) = 51.428571; 1000(30)(64)/60000 - 1000(51.428571)(16)/40000 = 32 - 20.571429 = 11.428571 mm
  const h = swayFrame({ h: 4, L: 4, P: 60, Ic: 100, Ib: 100 });
  near(h.foot, 68.571429, 'foot', 1e-05); near(h.head, 51.428571, 'head', 1e-05); near(h.sway, 11.428571, 'sway', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h: u(3, 6), L: u(3, 9), P: u(10, 100), Ic: u(50, 400), Ib: u(20, 600) }; let r; try { r = swayFrame(v); } catch { continue; }
    const kc = (200 * v.Ic) / v.h; const kb = (200 * v.Ib) / v.L; const psi = r.sway / 1000 / v.h; const th = (6 * kc * psi) / (4 * kc + 6 * kb); near(6 * kb * th, r.head, 'slope deflection, top'); near(6 * kc * psi - 2 * kc * th, r.foot, 'slope deflection, foot'); near(2 * (r.foot + r.head), v.P * v.h, 'story shear'); near(r.T * v.L + 2 * r.foot, v.P * v.h, 'whole frame');
  }
  for (const bad of [{ h: 4, L: 4, P: 60, Ic: 100, Ib: 0 }]) { let threw = false; try { swayFrame(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
