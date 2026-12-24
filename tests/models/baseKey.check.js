// Stage 3 checks for js/models/baseKey.js.
import { baseKey } from '../../js/models/baseKey.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 kN, 100 kN, 0.5: 1; 30 degrees, 18: Kp = 3; 0.8 + 0.4: 27(1.44) = 38.88; need 50: sqrt(50/27) = 1.360828 - 0.8
  const h = baseKey({ N: 200, Pa: 100, u: 0.5, q: 30, g: 18, t: 0.8, k: 0.4 });
  near(h.F, 1, 'F', 1e-05); near(h.Pp, 38.88, 'Pp', 1e-05); near(h.k0, 0.5608276348795433, 'k0', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(180, 350), Pa: u(90, 160), u: u(0.4, 0.55), q: u(28, 36), g: u(17, 19), t: u(0.5, 1), k: u(0.2, 0.7) }; let r; try { r = baseKey(v); } catch { continue; }
    if (r.k0 > 0) near((v.u * v.N + (r.Kp * v.g * (v.t + r.k0) ** 2) / 2) / v.Pa, 1.5, 'safety with the least key');
  }
  for (const bad of [{ N: 200, Pa: 0, u: 0.5, q: 30, g: 18, t: 0.8, k: 0.4 }]) { let threw = false; try { baseKey(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
