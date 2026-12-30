// Stage 3 checks for js/models/blastShake.js.
import { blastShake } from '../../js/models/blastShake.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 10 mm/s, 150 m, 1000, 1.6: 100^0.625 = 17.7828; 8.43511^2 = 71.1512
  const h = blastShake({ v: 10, R: 150, K: 1000, b: 1.6 });
  near(h.s, 17.78279410038923, 's', 1e-05); near(h.W, 71.15124735378853, 'W', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { v: u(3, 50), R: u(30, 400), K: u(400, 1500), b: u(1.4, 1.8) }; let r; try { r = blastShake(v); } catch { continue; }
    near(v.K * (v.R / Math.sqrt(r.W)) ** -v.b, v.v, 'vibration at the limit');
  }
  for (const bad of [{ v: 10, R: 0, K: 1000, b: 1.6 }]) { let threw = false; try { blastShake(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
