// Stage 3 checks for js/models/leanDam.js.
import { leanDam } from '../../js/models/leanDam.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 23.544, 40%: s = 2.4; 20/sqrt(2.4) = 12.9099; 20/sqrt 2 = 14.1421; 392.4
  const h = leanDam({ H: 20, g: 23.544, k: 40 });
  near(h.B0, 12.909944487358056, 'B0', 1e-05); near(h.B, 14.142135623730951, 'B', 1e-05); near(h.q, 392.4, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(8, 60), g: u(22, 25), k: u(0, 100) }; let r; try { r = leanDam(v); } catch { continue; }
    const W = (v.g * r.B * v.H) / 2; const U = ((v.k / 100) * 9.81 * v.H * r.B) / 2; const M = (W * 2 * r.B) / 3 - (U * 2 * r.B) / 3 - (9.81 * v.H ** 3) / 6; near(M / (W - U), r.B / 3, 'resultant at the third point'); near((2 * (W - U)) / r.B, r.q, 'toe pressure');
  }
  for (const bad of [{ H: 20, g: 23.544, k: 140 }]) { let threw = false; try { leanDam(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
