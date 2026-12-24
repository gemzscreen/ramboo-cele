// Stage 3 checks for js/models/fittingLosses.js.
import { fittingLosses } from '../../js/models/fittingLosses.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m, 30 m of 200 mm, 0.02, 2.5, 0.4: K = 3 + 0.5 + 2.5 + 0.8 + 1 = 7.8; v = 3.171992; Q = 99.6510; 2.5(4)/7.8 = 1.282051
  const h = fittingLosses({ H: 4, L: 30, D: 200, f: 0.02, kv: 2.5, kb: 0.4 });
  near(h.K, 7.8, 'K', 1e-05); near(h.v, 3.171992821798067, 'v', 1e-05); near(h.Q, 99.65109346200364, 'Q', 1e-05); near(h.hv, 1.2820512820512822, 'hv', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(1, 10), L: u(10, 60), D: u(100, 400), f: u(0.015, 0.03), kv: u(0.2, 6), kb: u(0.2, 0.9) }; let r; try { r = fittingLosses(v); } catch { continue; }
    const h = (r.v * r.v) / 19.62; near(h * (r.kf + 1.5 + 2 * v.kb) + r.hv, v.H, 'energy'); near((r.Q / 1000) / ((Math.PI / 4) * (v.D / 1000) ** 2), r.v, 'flow');
  }
  for (const bad of [{ H: 4, L: 30, D: 0, f: 0.02, kv: 2.5, kb: 0.4 }]) { let threw = false; try { fittingLosses(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
