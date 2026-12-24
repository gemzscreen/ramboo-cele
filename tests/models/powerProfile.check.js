// Stage 3 checks for js/models/powerProfile.js.
import { powerProfile } from '../../js/models/powerProfile.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: n = 7: 98/120 = 0.8166667; 6 m/s: 4.9 m/s; 200 mm: 10 pi x 4.9 = 153.9380 L/s
  const h = powerProfile({ um: 6, n: 7, D: 200 });
  near(h.V, 4.9, 'V', 1e-05); near(h.Q, 153.93804002589985, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { um: u(1, 6), n: u(5, 10), D: u(100, 600) }; let r; try { r = powerProfile(v); } catch { continue; }
    let q = 0; const k = 20000; for (let i = 0; i < k; i++) { const y = ((i + 0.5) / k) ** 2; q += (2 * (1 - y) * v.um * y ** (1 / v.n) * 2 * Math.sqrt(y)) / k; } near(q, r.V, 'sum over rings', 1e-4);
  }
  for (const bad of [{ um: 6, n: 0, D: 200 }]) { let threw = false; try { powerProfile(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
