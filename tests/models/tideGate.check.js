// Stage 3 checks for js/models/tideGate.js.
import { tideGate } from '../../js/models/tideGate.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 2 m, 2 and 3 m: 90.45 - 39.24 = 51.21; 90.45(3) - 39.24(3.33333) = 140.55; 130.8/4 = 32.7
  const h = tideGate({ H: 4, b: 2, y: 2, s: 3 });
  near(h.F, 51.21, 'F', 1e-05); near(h.M, 140.55, 'M', 1e-05); near(h.P, 32.7, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(3, 5), b: u(1, 4), y: u(0.8, 1.8), s: u(1.9, 2.9) }; let r; try { r = tideGate(v); } catch { continue; }
    let q = 0; const n = 2000; for (let i = 0; i < n; i++) { const z = ((i + 0.5) * v.y) / n; q += 9.81 * z * v.b * (v.H - v.y + z) * (v.y / n); } near(q / v.H, r.P, 'slice by slice', 1e-5);
  }
  for (const bad of [{ H: 4, b: 2, y: 3, s: 2 }]) { let threw = false; try { tideGate(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
