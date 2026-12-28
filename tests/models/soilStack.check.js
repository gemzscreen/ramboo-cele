// Stage 3 checks for js/models/soilStack.js.
import { soilStack } from '../../js/models/soilStack.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Against the monograph in its own units: v = 3.0(q/d)^0.4 ft/s and q = 27.8 r^(5/3) d^(8/3) gpm. By hand 6.309 L/s = 100 gpm in 4 in: 3(3.623898) = 10.871695 ft/s = 3.313693 m/s; 0.052(118.193744) = 6.146075 ft = 1.873324 m
  const h = soilStack({ Q: 100 / 15.8503, D: 101.6 }); near(h.v, 3.313693, 'v', 1e-5); near(h.Lt, 1.873324, 'Lt', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(0.5, 12), D: u(75, 150) }; const r = soilStack(v); const d = v.D / 25.4; near(27.8 * r.r ** (5 / 3) * d ** (8 / 3), v.Q * 15.8503, 'capacity formula', 5e-3); near(27.8 * (7 / 24) ** (5 / 3) * d ** (8 / 3), r.Qmax * 15.8503, 'limit', 5e-3);
    near((Math.PI * r.film * (v.D - r.film) * r.v) / 1000, v.Q, 'flow in the ring');
  }
  for (const bad of [{ Q: 0, D: 100 }]) { let threw = false; try { soilStack(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
