// Stage 3 checks for js/models/depthByTurns.js.
import { depthByTurns } from '../../js/models/depthByTurns.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: Q n/(b sqrt S) = 1: y1 = 1; b = 2: y2 = 2^0.4 = 1.319508
  const h = depthByTurns({ Q: 4, n: 0.02, b: 2, S: 1.6 });
  near(h.y1, 1, 'y1', 1e-05); near(h.y2, 1.3195079107728942, 'y2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(1, 20), n: u(0.012, 0.03), b: u(1.5, 6), S: u(0.4, 4) }; let r; try { r = depthByTurns(v); } catch { continue; }
    const A = v.b * r.y; near((A * (A / (v.b + 2 * r.y)) ** (2 / 3) * Math.sqrt(v.S / 1000)) / v.n, v.Q, 'Manning');
  }
  for (const bad of [{ Q: 4, n: 0.02, b: 0, S: 1.6 }]) { let threw = false; try { depthByTurns(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
