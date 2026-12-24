// Stage 3 checks for js/models/hotPipe.js.
import { thermalGap } from '../../js/models/thermalGap.js';
import { hotPipe } from '../../js/models/hotPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 m, 40 degrees: 4.68 mm; gap 1.68 mm: 200 x 3/10 = 60 MPa; i = 40 mm: pi^2(200000)/250^2 = 31.58273 MPa
  const h = hotPipe({ L: 10, T: 40, g: 1.68, A: 1500, i: 40 });
  near(h.d, 4.68, 'd', 1e-05); near(h.s0, 60, 's0', 1e-05); near(h.sb, 31.582734083485946, 'sb', 1e-05); near(h.P, 47.37410112522892, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 12), T: u(0, 60), g: u(0, 8), A: 1500, i: 40 }; let r; try { r = hotPipe(v); } catch { continue; }
    if (v.g > 0.01) near(thermalGap({ L: v.L, g: v.g, T0: 0, alpha: 11.7 }).dT, r.Tc, 'gap closes'); if (r.s0 > 0) near(2.34 * (v.T - r.Tc), r.s0, 'stress after the gap has closed'); near(hotPipe({ ...v, i: 2 * v.i }).sb, 4 * r.sb, 'twice the radius');
  }
  for (const bad of [{ L: 0, T: 40, g: 1.68, A: 1500, i: 40 }]) { let threw = false; try { hotPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
