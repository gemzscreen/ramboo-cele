// Stage 3 checks for js/models/priceCut.js.
import { priceCut } from '../../js/models/priceCut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 and 60 pesos, 10%: 40 to 30, rise 33.33333%
  const h = priceCut({ P: 100, V: 60, c: 10 });
  near(h.m0, 40, 'm0', 1e-05); near(h.m1, 30, 'm1', 1e-05); near(h.x, 33.333333333333336, 'x', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(100, 500), V: u(30, 70), c: u(2, 20) }; let r; try { r = priceCut(v); } catch { continue; }
    near(1000 * r.m0, 1000 * (1 + r.x / 100) * r.m1, 'same profit');
  }
  for (const bad of [{ P: 100, V: 95, c: 10 }]) { let threw = false; try { priceCut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
