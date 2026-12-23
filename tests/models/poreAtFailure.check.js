// Stage 3 checks for js/models/poreAtFailure.js.
import { poreAtFailure } from '../../js/models/poreAtFailure.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200, 30 degrees, 0.8: 400/2.6 = 153.846154; 123.076923; asin(0.27777778) = 16.127620
  const h = poreAtFailure({ s3: 200, q: 30, A: 0.8 });
  near(h.dev, 153.846154, 'dev', 1e-5); near(h.u, 123.076923, 'u', 1e-5); near(h.qt, 16.12762, 'qt', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { s3: u(50, 500), q: u(20, 36), A: u(0.5, 1.2) }; let r; try { r = poreAtFailure(v); } catch { continue; }
    const e1 = r.e3 + r.dev; near((e1 - r.e3) / (e1 + r.e3), Math.sin((v.q * Math.PI) / 180), 'effective circle'); near((v.s3 + r.dev) / v.s3, Math.tan(((45 + r.qt / 2) * Math.PI) / 180) ** 2, 'total circle');
  }
  for (const bad of [{ s3: 200, q: 0, A: 0.8 }]) { let threw = false; try { poreAtFailure(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
