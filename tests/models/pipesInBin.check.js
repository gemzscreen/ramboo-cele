// Stage 3 checks for js/models/pipesInBin.js.
import { pipesInBin } from '../../js/models/pipesInBin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1.0 m in 1.6 m, 8 and 12 kN: cos q = 0.6; 10; 6; 20 kN
  const h = pipesInBin({ d: 1, b: 1.6, W1: 8, W2: 12 });
  near(h.N, 10, 'N', 1e-05); near(h.P, 6, 'P', 1e-05); near(h.R, 20, 'R', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(0.8, 1.5), b: u(1.6, 2.2), W1: u(2, 20), W2: u(2, 20) }; let r; try { r = pipesInBin(v); } catch { continue; }
    near(Math.hypot(v.W1, r.P), r.N, 'triangle of forces'); near(r.P * v.d * Math.sin((r.q * Math.PI) / 180), v.W1 * (v.b - v.d), 'moments');
  }
  for (const bad of [{ d: 1, b: 2.6, W1: 8, W2: 12 }]) { let threw = false; try { pipesInBin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
