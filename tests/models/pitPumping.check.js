// Stage 3 checks for js/models/pitPumping.js.
import { pitPumping } from '../../js/models/pitPumping.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 300 m2, 1.8 m, 2 pumps of 20 L/s, 10 in: 540 m3 at 30 L/s: 5 h
  const h = pitPumping({ A: 300, h: 1.8, n: 2, q: 20, i: 10 });
  near(h.V, 540, 'V', 1e-05); near(h.N, 30, 'N', 1e-05); near(h.t, 5, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(100, 1000), h: u(0.5, 4), n: 2 + Math.floor(u(0, 3)), q: u(10, 40), i: u(2, 15) }; let r; try { r = pitPumping(v); } catch { continue; }
    near(((v.n * v.q - v.i) * 3600 * r.t) / 1000, r.V, 'water taken out');
  }
  for (const bad of [{ A: 300, h: 1.8, n: 1, q: 10, i: 10 }]) { let threw = false; try { pitPumping(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
