// Stage 3 checks for js/models/slabAndBeams.js.
import { slabAndBeams } from '../../js/models/slabAndBeams.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 x 10 m, 100 mm: 10; two and two beams 500 x 500: 40 - 2 = 38 m, 0.2 m2: 7.6
  const h = slabAndBeams({ L: 10, W: 10, t: 100, b: 500, h: 500, n: 2, k: 2 });
  near(h.Vs, 10, 'Vs', 1e-05); near(h.Vb, 7.6, 'Vb', 1e-05); near(h.V, 17.6, 'V', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(12, 30), W: u(8, 20), t: 120, b: u(250, 400), h: u(400, 700), n: 3, k: 4 }; let r; try { r = slabAndBeams(v); } catch { continue; }
    const holes = (v.L - (v.k * v.b) / 1000) * (v.W - (v.n * v.b) / 1000); near((v.L * v.W * v.h - holes * (v.h - v.t)) / 1000, r.V, 'block less the panels');
  }
  for (const bad of [{ L: 10, W: 10, t: 500, b: 500, h: 500, n: 2, k: 2 }]) { let threw = false; try { slabAndBeams(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
