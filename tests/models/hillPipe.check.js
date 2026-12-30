// Stage 3 checks for js/models/hillPipe.js.
import { hillPipe } from '../../js/models/hillPipe.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 m, 2 m, 4 km, 1 km, 300 mm, 0.02: sqrt(1.4715) = 1.21305; 85.7456 L/s; 5 m; 68.67 kPa; 2 m
  const h = hillPipe({ H: 20, z: 1, L: 4, a: 1, D: 300, f: 0.02 });
  near(h.v, 1.2130539971493437, 'v', 1e-05); near(h.Q, 85.74573433167252, 'Q', 1e-05); near(h.p, 58.86, 'p', 1e-05); near(h.zm, 2, 'zm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(8, 40), z: u(0.5, 4), L: u(1, 8), a: u(0.1, 0.9), D: u(150, 600), f: u(0.015, 0.03) }; let r; try { r = hillPipe(v); } catch { continue; }
    near((v.f * 1000 * v.L * r.v ** 2) / ((v.D / 1000) * 2 * 9.81), v.H, 'all the head is lost in friction'); near(hillPipe({ ...v, z: 0.5, a: v.a / 2 }).hf, r.hf / 2, 'loss grows with the length');
  }
  for (const bad of [{ H: 20, z: 1, L: 4, a: 5, D: 300, f: 0.02 }]) { let threw = false; try { hillPipe(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
