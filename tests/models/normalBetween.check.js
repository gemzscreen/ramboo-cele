// Normal share between two values, against numerical integration of the curve.
import { normalBetween } from '../../js/models/normalBetween.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Table values: within one deviation 68.2689%, below -1 15.8655%.
  const h = normalBetween({ mu: 75, s: 5, a: 70, b: 80 }); near(h.between, 68.26895, 'one deviation'); near(h.below, 15.86553, 'below');
  for (let i = 0; i < Math.min(runs, 300); i++) {
    const v = { mu: u(50, 100), s: u(3, 15) }; const p = [v.mu + v.s * u(-4, 4), v.mu + v.s * u(-4, 4)].sort((x, y) => x - y); [v.a, v.b] = p; const r = normalBetween(v);
    const n = 200; const d = (v.b - v.a) / n; let sum = 0; for (let k = 0; k <= n; k++) sum += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * r.pdf(v.a + k * d);
    near(r.between, (100 * sum * d) / (3 * v.s * Math.sqrt(2 * Math.PI)), 'area', 1e-5);
  }
  let threw = false; try { normalBetween({ mu: 75, s: 5, a: 80, b: 70 }); } catch { threw = true; } if (!threw) failures.push('accepts limits out of order');
  return failures;
}
