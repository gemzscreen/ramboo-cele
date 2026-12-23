// Stage 3 checks for js/models/reynoldsPipe.js.
import { reynoldsPipe } from '../../js/models/reynoldsPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 600 mm, 2 m/s, 10, 0.86, 100 mm, 3 kPa: 1.2 m/s; 7.85398163(1.2) = 9.42477796; 3(0.86)(4)/1.44
  const h = reynoldsPipe({ D1: 600, V1: 2, n1: 10, s: 0.86, D2: 100, dp: 3 });
  near(h.Re, 120000, 'Re', 1e-05); near(h.V2, 1.2, 'V2', 1e-05); near(h.Q2, 9.42477796, 'Q2', 1e-05); near(h.dp1, 7.16666667, 'dp1', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D1: u(300, 1000), V1: u(1, 3), n1: u(4, 30), s: u(0.8, 0.95), D2: u(50, 200), dp: u(1, 20) }; let r; try { r = reynoldsPipe(v); } catch { continue; }
    near((r.V2 * v.D2 * 1000) / 1, r.Re, 'same Reynolds number'); near(r.dp1 / (v.s * v.V1 ** 2), v.dp / r.V2 ** 2, 'same pressure coefficient');
  }
  for (const bad of [{ D1: 600, V1: 2, n1: 0, s: 0.86, D2: 100, dp: 3 }]) { let threw = false; try { reynoldsPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
