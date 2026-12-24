// Stage 3 checks for js/models/threeReadings.js.
import { threeReadings } from '../../js/models/threeReadings.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200, 300, 350 mm, 3 months: 400 mm; 87.5%; 3 ln(0.4)/ln(0.5) = 3.965784
  const h = threeReadings({ s1: 200, s2: 300, s3: 350, dt: 3 });
  near(h.b, 0.5, 'b', 1e-05); near(h.Sf, 400, 'Sf', 1e-05); near(h.U, 87.5, 'U', 1e-05); near(h.t, 3.9657842846620865, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { s1: u(100, 300), s2: u(301, 420), s3: u(421, 520), dt: u(1, 6) }; let r; try { r = threeReadings(v); } catch { continue; }
    let left = r.Sf - v.s1; left *= r.b; near(r.Sf - left, v.s2, 'second reading'); left *= r.b; near(r.Sf - left, v.s3, 'third reading'); near(left * r.b ** (r.t / v.dt), 0.05 * r.Sf, 'five percent left');
  }
  for (const bad of [{ s1: 200, s2: 300, s3: 400, dt: 3 }]) { let threw = false; try { threeReadings(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
