// Stage 3 checks for js/models/ditchMound.js.
import { ditchMound } from '../../js/models/ditchMound.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 m, 10 mm/day, 1 m/day, 1 m: h^2 = 1 + 0.01(400) = 5; 200 L/day; 3 m of ground: 2 sqrt(3/0.01) = 34.64102 m
  const h = ditchMound({ L: 40, N: 10, k: 1, H: 1, G: 3 });
  near(h.h, 2.23606797749979, 'h', 1e-05); near(h.q, 200, 'q', 1e-05); near(h.Lm, 34.64101615137755, 'Lm', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(10, 100), N: u(1, 20), k: u(0.5, 10), H: 1, G: 3 }; let r; try { r = ditchMound(v); } catch { continue; }
    near(ditchMound({ ...v, L: r.Lm }).h, 2, 'one meter below the ground'); const e = 1e-4; const x = 0.2 * v.L; near((1000 * v.k * r.at(x) * (r.at(x + e) - r.at(x - e))) / (2 * e), v.N * (v.L / 2 - x), 'Darcy', 1e-4);
  }
  for (const bad of [{ L: 40, N: 10, k: 1, H: 3, G: 3 }]) { let threw = false; try { ditchMound(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
