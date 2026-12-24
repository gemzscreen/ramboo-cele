// Stage 3 checks for js/models/worthPrice.js.
import { worthPrice } from '../../js/models/worthPrice.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25%, 2 years: (1.5625 - 1)/(0.25 x 1.5625) = 1.44; 100(1.44) + 25/1.5625 = 160
  const h = worthPrice({ A: 100, S: 25, i: 25, n: 2 });
  near(h.a, 1.44, 'a', 1e-05); near(h.P, 160, 'P', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(50, 300), S: u(20, 200), i: u(6, 20), n: 3 + Math.floor(u(0, 9)) }; let r; try { r = worthPrice(v); } catch { continue; }
    let P = v.S / (1 + v.i / 100) ** v.n; for (let t = 1; t <= v.n; t++) P += v.A / (1 + v.i / 100) ** t; near(P, r.P, 'year by year');
  }
  for (const bad of [{ A: 0, S: 25, i: 25, n: 2 }]) { let threw = false; try { worthPrice(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
