// Stage 3 checks for js/models/seaHorizon.js.
import { seaHorizon } from '../../js/models/seaHorizon.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 2.7 and 27 m: 6.32456 + 20 = 26.3246
  const h = seaHorizon({ h1: 2.7, h2: 27 });
  near(h.K1, 6.324555320336759, 'K1', 1e-05); near(h.K2, 20, 'K2', 1e-05); near(h.K, 26.32455532033676, 'K', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { h1: u(1.5, 20), h2: u(10, 80) }; let r; try { r = seaHorizon(v); } catch { continue; }
    near(0.0675 * r.K1 ** 2, v.h1, 'eye'); near(0.0675 * (r.K - r.K1) ** 2, v.h2, 'light');
  }
  for (const bad of [{ h1: 0, h2: 27 }]) { let threw = false; try { seaHorizon(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
