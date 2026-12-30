// Stage 3 checks for js/models/dryingCore.js.
import { dryingCore } from '../../js/models/dryingCore.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40%, 20%, 20%, 2.7: 1.08; 2.08(0.8) - 1 = 0.664; 81.3253%; 9.81(3.24)/1.664 = 19.1012
  const h = dryingCore({ w0: 40, w1: 20, p: 20, G: 2.7 });
  near(h.e1, 0.664, 'e1', 1e-05); near(h.S1, 81.32530120481927, 'S1', 1e-05); near(h.g1, 19.10120192307693, 'g1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { w0: u(30, 60), w1: u(10, 29), p: u(5, 25), G: u(2.65, 2.78) }; let r; try { r = dryingCore(v); } catch { continue; }
    const V0 = 1 + r.e0; const V1 = 1 + r.e1; near((100 * (V0 - V1)) / V0, v.p, 'loss of volume'); near((9.81 * (v.G + (r.S1 / 100) * r.e1)) / V1, r.g1, 'unit weight from the parts');
  }
  for (const bad of [{ w0: 20, w1: 40, p: 20, G: 2.7 }]) { let threw = false; try { dryingCore(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
