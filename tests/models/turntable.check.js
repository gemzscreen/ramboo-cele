// Stage 3 checks for js/models/turntable.js.
import { turntable } from '../../js/models/turntable.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 200 kg, 2 m: 400; 60 kg at 2 and 0.5 m: 640 and 415; 10 rpm: 15.4217
  const h = turntable({ M: 200, R: 2, m: 60, a: 2, b: 0.5, n: 10 });
  near(h.I1, 640, 'I1', 1e-05); near(h.n2, 15.421686746987952, 'n2', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { M: u(80, 500), R: u(1.5, 3), m: u(40, 100), a: u(1, 1.5), b: u(0.2, 0.9), n: u(5, 20) }; let r; try { r = turntable(v); } catch { continue; }
    near(((v.M * v.R ** 2) / 2) * v.n + v.m * v.a ** 2 * v.n, ((v.M * v.R ** 2) / 2) * r.n2 + v.m * v.b ** 2 * r.n2, 'angular momentum');
  }
  for (const bad of [{ M: 200, R: 2, m: 60, a: 3, b: 0.5, n: 10 }]) { let threw = false; try { turntable(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
