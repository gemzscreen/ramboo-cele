// Stage 3 checks for js/models/backPressure.js.
import { backPressure } from '../../js/models/backPressure.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400, 200, 400, 500: 200 and 600; asin 0.5 = 30; 600
  const h = backPressure({ s3: 400, u: 200, q: 400, t: 500 });
  near(h.e1, 600, 'e1', 1e-05); near(h.f, 30, 'f', 1e-05); near(h.q2, 600, 'q2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s3: u(300, 600), u: u(100, 290), q: u(100, 900), t: u(300, 700) }; let r; try { r = backPressure(v); } catch { continue; }
    near(r.e1 / r.e3, Math.tan(((45 + r.f / 2) * Math.PI) / 180) ** 2, 'ratio at failure'); near(backPressure({ s3: v.t, u: v.u, q: r.q2, t: v.t }).f, r.f, 'same soil');
  }
  for (const bad of [{ s3: 400, u: 500, q: 400, t: 500 }]) { let threw = false; try { backPressure(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
