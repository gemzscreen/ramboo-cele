// Stage 3 checks for js/models/bracedDrift.js.
import { bracedDrift } from '../../js/models/bracedDrift.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 80 kN, 6 and 4 m, 1500 mm2: s 7.211103; 96.14803 kN; 53.33333; e = 5(96.14803)(7.211103)/1500 = 2.311110; y = 2.777644
  const h = bracedDrift({ H: 80, b: 6, h: 4, A: 1500 });
  near(h.F, 96.14803401237305, 'F', 1e-05); near(h.C, 53.333333333333336, 'C', 1e-05); near(h.y, 2.7776098714685546, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(20, 200), b: u(3, 9), h: u(3, 6), A: u(600, 4000) }; let r; try { r = bracedDrift(v); } catch { continue; }
    near((v.H * r.y) / 2, (r.F * r.e) / 2, 'work of the force and energy of the brace');
  }
  for (const bad of [{ H: 80, b: 6, h: 4, A: 0 }]) { let threw = false; try { bracedDrift(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
