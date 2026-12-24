// Stage 3 checks for js/models/liftedPile.js.
import { liftedPile } from '../../js/models/liftedPile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 mm: 3.84, 5.76 kN/m; 20 m: 5.76(400)(0.0215) = 49.536; 900 kN: 5.625 - 4.644 = 0.981; 60 kN m: sqrt(20.8333)/0.293
  const h = liftedPile({ b: 400, L: 20, Pe: 900 });
  near(h.M, 49.536, 'M', 1e-05); near(h.f, 0.981, 'f', 1e-05); near(h.L1, 15.578002204356261, 'L1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(300, 500), L: u(12, 26), Pe: u(500, 2000) }; let r; try { r = liftedPile(v); } catch { continue; }
    let top = 0; for (let i = 0; i <= 2000; i++) { const x = (i / 2000) * v.L; const a = 0.207 * v.L; top = Math.max(top, Math.abs((r.w * x * x) / 2 - (x > a ? ((r.w * v.L) / 2) * (x - a) : 0) - (x > v.L - a ? ((r.w * v.L) / 2) * (x - v.L + a) : 0))); } near(top, r.M, 'largest moment along the pile', 1e-3); const a = 0.293 * r.L1; near((r.w * a * a) / 2, r.M0, 'one sling'); const R = (r.w * r.L1 * (r.L1 / 2 - a)) / (r.L1 - a); if ((R * R) / (2 * r.w) > r.M0 * 1.0001) failures.push('the moment between the sling and the ground is larger');
  }
  for (const bad of [{ b: 400, L: 20, Pe: 0 }]) { let threw = false; try { liftedPile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
