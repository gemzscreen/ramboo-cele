// Stage 3 checks for js/models/troughRise.js.
import { troughRise } from '../../js/models/troughRise.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.2 m, 0.5, 10 m, 0.8 m, 0.6 m3/min: T = 2, 0.6/20 = 30 mm/min
  const h = troughRise({ b: 1.2, z: 0.5, L: 10, h: 0.8, Q: 0.6 });
  near(h.T, 2, 'T', 1e-05); near(h.s, 30, 's', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(0.5, 4), z: u(0.3, 2), L: u(5, 40), h: u(0.3, 2), Q: u(0.2, 4) }; let r; try { r = troughRise(v); } catch { continue; }
    const V = (h) => v.L * h * (v.b + v.z * h); const d = 1e-5; near(V(v.h + (r.s / 1000) * d) - V(v.h - (r.s / 1000) * d), 2 * v.Q * d, 'volume in a short time', 1e-6);
  }
  for (const bad of [{ b: 1.2, z: 0.5, L: 0, h: 0.8, Q: 0.6 }]) { let threw = false; try { troughRise(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
