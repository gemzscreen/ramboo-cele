// Stage 3 checks for js/models/hoistRush.js.
import { hoistRush } from '../../js/models/hoistRush.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 130 workers, 16 places, 60 m at 40 m/min, 1.5 min: 9 trips; 9(3) + 8(1.5) = 39
  const h = hoistRush({ N: 130, n: 16, H: 60, s: 40, a: 1.5 });
  near(h.k, 9, 'k', 1e-05); near(h.T, 39, 'T', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(20, 400), n: u(6, 30), H: u(20, 200), s: u(20, 90), a: u(0.5, 3) }; let r; try { r = hoistRush(v); } catch { continue; }
    let left = v.N; let T = 0; while (left > 1e-9) { T += v.a + r.o; left -= v.n; if (left > 1e-9) T += r.o; } near(T, r.T, 'trip by trip');
  }
  for (const bad of [{ N: 130, n: 16, H: 60, s: 0, a: 1.5 }]) { let threw = false; try { hoistRush(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
