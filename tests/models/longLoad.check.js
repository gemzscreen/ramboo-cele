// Stage 3 checks for js/models/longLoad.js.
import { longLoad } from '../../js/models/longLoad.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 kPa, 4 m at 2 m: c = 90 degrees: 100(1.570796 + 1)/pi = 81.831; s = 63.435 degrees: 100(1.107149 + 0.4)/pi = 47.974; 66.667
  const h = longLoad({ q: 100, B: 4, z: 2 });
  near(h.mid, 81.83098861837907, 'mid', 1e-05); near(h.edge, 47.9740336823083, 'edge', 1e-05); near(h.spread, 66.66666666666667, 'spread', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(50, 250), B: u(2, 12), z: u(1, 12) }; let r; try { r = longLoad(v); } catch { continue; }
    // sum of thin line loads, 2 q dx z^3/(pi R^4)
    const sum = (x0) => { const N = 4000; let t = 0; for (let i = 0; i < N; i++) { const x = ((i + 0.5) / N - 0.5) * v.B - x0; t += (2 * v.q * v.B * v.z ** 3) / (N * Math.PI * (x * x + v.z * v.z) ** 2); } return t; }; near(sum(0), r.mid, 'line loads, center', 1e-4); near(sum(v.B / 2), r.edge, 'line loads, edge', 1e-4);
  }
  for (const bad of [{ q: 100, B: 4, z: 0 }]) { let threw = false; try { longLoad(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
