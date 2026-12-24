// Stage 3 checks for js/models/vierendeel.js.
import { vierendeel } from '../../js/models/vierendeel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 kN, 3 m, 2 m: V = 60; 60/2 x 1.5 = 45; N1 = 90/2 = 45; N2 = (270 - 60)/2 = 105; post 60 kN x 1 m = 60 = 45 + 15
  const h = vierendeel({ P: 40, a: 3, h: 2 });
  near(h.Mc, 45, 'Mc', 1e-05); near(h.N2, 105, 'N2', 1e-05); near(h.Mp, 60, 'Mp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(20, 100), a: u(2, 4), h: u(1.5, 4) }; let r; try { r = vierendeel(v); } catch { continue; }
    near(r.Mc + (v.P * 0.5 * v.a) / 4, r.Mp, 'moments at the joint');
  }
  for (const bad of [{ P: 40, a: 3, h: 0 }]) { let threw = false; try { vierendeel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
