// Stage 3 checks for js/models/springStop.js.
import { springStop } from '../../js/models/springStop.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 50 kg, 30 degrees, 0.2, 3 m, 20 kN/m: F = 490.5(0.326795) = 160.293 N; v = 4.3857; x = 0.22745
  const h = springStop({ m: 50, a: 30, u: 0.2, d: 3, k: 20 });
  near(h.v, 4.385789432547987, 'v', 1e-05); near(h.x, 0.2274505287577162, 'x', 1e-05); near(h.S, 4.549010575154324, 'S', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m: u(20, 300), a: u(20, 45), u: u(0, 0.3), d: u(1, 6), k: u(5, 60) }; let r; try { r = springStop(v); } catch { continue; }
    near(500 * v.k * r.x ** 2, r.F * (v.d + r.x), 'energy'); near(r.v ** 2, 2 * r.acc * v.d, 'speed');
  }
  for (const bad of [{ m: 50, a: 10, u: 0.4, d: 3, k: 20 }]) { let threw = false; try { springStop(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
