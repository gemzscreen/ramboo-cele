// Stage 3 checks for js/models/twoFactorIntegral.js.
import { twoFactorIntegral } from '../../js/models/twoFactorIntegral.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 30, 2, 5, 6: 10 ln[5(8)/(2(11))] = 10 ln 1.8181818 = 5.97837
  const h = twoFactorIntegral({ K: 30, a: 2, b: 5, c: 6 });
  near(h.m, 10, 'm', 1e-5); near(h.A, 5.97837, 'A', 1e-5);
  for (let i = 0; i < runs; i++) {
    const v = { K: u(5, 60), a: u(1, 3), b: u(4, 9), c: u(2, 10) }; let r; try { r = twoFactorIntegral(v); } catch { continue; }
    let s = 0; const N = 2000; for (let j = 0; j < N; j++) { const x = ((j + 0.5) * v.c) / N; s += ((v.K / ((x + v.a) * (x + v.b))) * v.c) / N; } near(s, r.A, 'strips', 1e-5);
  }
  for (const bad of [{ K: 30, a: 2, b: 2, c: 6 }]) { let threw = false; try { twoFactorIntegral(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
