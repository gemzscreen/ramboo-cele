// Stage 3 checks for js/models/bimetalStrip.js.
import { bimetalStrip } from '../../js/models/bimetalStrip.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: same stiffness, 1 mm each, 8 x 10^-6 x 100: k = 24(8 x 10^-4)/(2 x 16) = 6 x 10^-4; 100 mm: 3 mm; b 12: EI = 12 000(33.3333 + 100) = 1.6 x 10^6; P = 1.5(960)/100 = 14.4
  const h = bimetalStrip({ t: 1, b: 12, L: 100, E2: 200, a2: 20, T: 100 });
  near(h.rho, 1.6666666666666667, 'rho', 1e-05); near(h.y, 3, 'y', 1e-05); near(h.P, 14.4, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { t: u(0.5, 2), b: u(10, 30), L: u(60, 200), E2: u(70, 120), a2: u(17, 24), T: u(20, 150) }; let r; try { r = bimetalStrip(v); } catch { continue; }
    const e = ((v.a2 - 12) * 1e-6 * v.T); const [EA, EB] = [200000, 1000 * v.E2]; const N = ((EA + EB) * v.b * v.t ** 3 * r.k) / 12 / v.t; near(N / (EA * v.b * v.t) + N / (EB * v.b * v.t) + r.k * v.t, e, 'same length at the joint'); near((r.P * v.L ** 3) / (3 * r.EI), r.y, 'back to straight');
  }
  for (const bad of [{ t: 1, b: 12, L: 100, E2: 200, a2: 12, T: 100 }]) { let threw = false; try { bimetalStrip(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
