// Stage 3 checks for js/models/boxColumn.js.
import { boxColumn } from '../../js/models/boxColumn.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 x 12, 6 m: 276; 13 824 mm2; sqrt(166 176/12) = 117.677; 50.9870; 759.305; 248(0.658)^0.326614 = 216.312; 2691.27
  const h = boxColumn({ B: 300, t: 12, L: 6 });
  near(h.A, 13824, 'A', 1e-05); near(h.r, 117.6775254668452, 'r', 1e-05); near(h.c, 216.31237161626117, 'c', 1e-05); near(h.P, 2691.272002700875, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(150, 600), t: u(6, 25), L: u(2, 14) }; let r; try { r = boxColumn(v); } catch { continue; }
    near((v.B ** 4 - r.b ** 4) / 12 / r.A, r.r ** 2, 'inertia of the box'); if (r.c > 248 || r.c > r.e) failures.push('critical stress too high');
  }
  for (const bad of [{ B: 300, t: 150, L: 6 }]) { let threw = false; try { boxColumn(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
