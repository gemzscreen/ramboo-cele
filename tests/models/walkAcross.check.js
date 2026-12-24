// Stage 3 checks for js/models/walkAcross.js.
import { walkAcross } from '../../js/models/walkAcross.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 m at 1.2 m/s, 10 people, 3.2 s and 0.27 s: 3.2 + 10 + 2.7 = 15.9
  const h = walkAcross({ W: 12, v: 1.2, N: 10, a: 3.2, k: 0.27 });
  near(h.w, 10, 'w', 1e-05); near(h.G, 15.9, 'G', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(8, 30), v: u(0.9, 1.5), N: u(3, 40), a: u(2, 5), k: u(0.2, 0.5) }; let r; try { r = walkAcross(v); } catch { continue; }
    near((r.G - v.a - v.N * v.k) * v.v, v.W, 'distance walked');
  }
  for (const bad of [{ W: 12, v: 0, N: 10, a: 3.2, k: 0.27 }]) { let threw = false; try { walkAcross(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
