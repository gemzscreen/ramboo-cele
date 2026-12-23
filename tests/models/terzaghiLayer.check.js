// Consolidation with time, against a finite-difference solution.
import { terzaghiLayer } from '../../js/models/terzaghiLayer.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Known values: T = 0.197 gives U = 50% and T = 0.848 gives U = 90%.
  near(terzaghiLayer({ cv: 1, H: 2, t: 0.197, drains: 2 }).U, 50, 'U at T = 0.197', 2e-3); near(terzaghiLayer({ cv: 1, H: 1, t: 0.848, drains: 1 }).U, 90, 'U at T = 0.848', 1e-3);
  for (let i = 0; i < Math.min(runs, 12); i++) {
    const v = { cv: u(0.5, 5), H: u(2, 8), drains: rng() < 0.5 ? 1 : 2 }; const path = v.H / v.drains; const T = u(0.05, 1.2); v.t = (T * path * path) / v.cv;
    const n = 40; const steps = Math.ceil(T / (0.4 / (n * n))); const lam = (T / steps) * n * n; let p = new Array(n + 1).fill(1); p[0] = 0;
    for (let s = 0; s < steps; s++) p = p.map((x, k) => (k === 0 ? 0 : x + lam * (p[k - 1] - 2 * x + (k === n ? p[k - 1] : p[k + 1]))));
    let left = 0; for (let k = 0; k < n; k++) left += (p[k] + p[k + 1]) / 2 / n;
    const r = terzaghiLayer(v);
    near(r.U, 100 * (1 - left), 'U', 1e-2); near(r.ratio(path), p[n], 'pressure at the end of the path', 1e-2); near(r.ratio(path / 2), p[n / 2], 'pressure at half the path', 1e-2);
    near(r.at(r.t90), 90, 'U at t90', 1e-3); if (v.drains === 2) near(r.ratio(v.H * 0.3), r.ratio(v.H * 0.7), 'symmetry', 1e-6);
  }
  return failures;
}
