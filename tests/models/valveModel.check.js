// Stage 3 checks for js/models/valveModel.js.
import { valveModel } from '../../js/models/valveModel.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: scale 4, 2 m/s, 400 mm, 8 and 1: v = 1; d 100, q = 7.853982; P = 6(0.9)(4) = 21.6
  const h = valveModel({ n: 4, V: 2, D: 400, a: 8, b: 1, s: 0.9, p: 6 });
  near(h.v, 1, 'v', 1e-05); near(h.q, 7.853981633974483, 'q', 1e-05); near(h.P, 21.6, 'P', 1e-05); near(h.Re, 100000, 'Re', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: u(2, 10), V: u(0.5, 4), D: u(200, 900), a: u(2, 60), b: u(0.8, 1.2), s: u(0.7, 1), p: u(1, 50) }; let r; try { r = valveModel(v); } catch { continue; }
    near((1000 * r.v * r.d) / v.b, r.Re, 'Reynolds number'); near(v.p / r.v ** 2, r.P / (v.s * v.V ** 2), 'pressure coefficient');
  }
  for (const bad of [{ n: 0, V: 2, D: 400, a: 8, b: 1, s: 0.9, p: 6 }]) { let threw = false; try { valveModel(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
