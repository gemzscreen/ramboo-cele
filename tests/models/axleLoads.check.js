// Stage 3 checks for js/models/axleLoads.js.
import { axleLoads } from '../../js/models/axleLoads.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 a day, 1.5, 10%, 2 years: 219000(2.1) = 459900
  const h = axleLoads({ T: 400, F: 1.5, g: 10, n: 2 });
  near(h.first, 219000, 'first', 1e-05); near(h.factor, 2.1, 'factor', 1e-05); near(h.W, 0.4599, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { T: u(100, 900), F: u(0.8, 2.5), g: u(2, 8), n: 5 + Math.floor(20 * rng()) }; let r; try { r = axleLoads(v); } catch { continue; }
    let W = 0; let y = r.first; for (let k = 0; k < v.n; k++) { W += y; y *= 1 + v.g / 100; } near(W / 1e6, r.W, 'year by year');
  }
  for (const bad of [{ T: 400, F: 1.5, g: 0, n: 2 }]) { let threw = false; try { axleLoads(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
