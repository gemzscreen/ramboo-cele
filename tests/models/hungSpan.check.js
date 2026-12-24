// Stage 3 checks for js/models/hungSpan.js.
import { hungSpan } from '../../js/models/hungSpan.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8, 2 and 6 m, 15 kN/m, 80 kN: 1.25; 100 + 150 = 250; 160 + 120 = 280; 35 kN
  const h = hungSpan({ L: 8, c: 2, d: 6, w: 15, P: 80 });
  near(h.RB, 250, 'RB', 1e-05); near(h.MB, 280, 'MB', 1e-05); near(h.UA, 35, 'UA', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(5, 12), c: u(1, 3), d: u(3, 8), w: u(5, 30), P: u(20, 150) }; let r; try { r = hungSpan(v); } catch { continue; }
    const inf = (x) => (x <= v.L + v.c ? x / v.L : (r.y * (v.L + v.c + v.d - x)) / v.d); let s = 0; const T = v.L + v.c + v.d; const m = 4000; for (let i = 0; i < m; i++) s += (inf(((i + 0.5) * T) / m) * T) / m; near(s * v.w + v.P * r.y, r.RB, 'area of the influence line', 1e-4); const H = v.P + (v.w * v.d) / 2; near(H * v.c + (v.w * v.c * v.c) / 2, r.MB, 'statics of the arm');
  }
  for (const bad of [{ L: 8, c: 0, d: 6, w: 15, P: 80 }]) { let threw = false; try { hungSpan(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
