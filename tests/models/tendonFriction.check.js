// Stage 3 checks for js/models/tendonFriction.js.
import { tendonFriction } from '../../js/models/tendonFriction.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1300 MPa, 400 mm, 20 m, 0.2, 2: a 0.16; exponent 0.072, factor 0.93053089: 1209.6902; 6.9469107; 1254.8451(20000)/197000 = 127.39544
  const h = tendonFriction({ fj: 1300, e: 400, L: 20, mu: 0.2, K: 2 });
  near(h.a, 0.16, 'a', 1e-6); near(h.fx, 1209.6902, 'fx', 1e-6); near(h.loss, 6.9469107, 'loss', 1e-6); near(h.el, 127.39544, 'el', 1e-6);
  for (let i = 0; i < runs; i++) {
    const v = { fj: u(1000, 1450), e: u(150, 900), L: u(12, 45), mu: u(0.12, 0.25), K: u(0.5, 4) }; let r; try { r = tendonFriction(v); } catch { continue; }
    // Along the tendon in short steps: slope of the parabola and wobble.
    let f = v.fj; let s = 0; const N = 4000; for (let j = 0; j < N; j++) { s += (f * 1000 * v.L) / N; f -= f * (v.mu * r.a + (v.K * v.L) / 1000) / N; } near(f, r.fx, 'step by step', 1e-4); if (Math.abs(s / 197000 / r.el - 1) > 2.5e-2) failures.push('elongation');
  }
  for (const bad of [{ fj: 1300, e: 400, L: 0, mu: 0.2, K: 2 }]) { let threw = false; try { tendonFriction(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
