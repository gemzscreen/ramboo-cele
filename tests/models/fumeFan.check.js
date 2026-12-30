// Stage 3 checks for js/models/fumeFan.js.
import { fumeFan } from '../../js/models/fumeFan.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 18 g/h, 25 mg/m3, 4: 12; 48
  const h = fumeFan({ E: 18, L: 25, K: 4 });
  near(h.q, 12, 'q', 1e-05); near(h.Q, 48, 'Q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { E: u(2, 100), L: u(10, 60), K: u(1, 8) }; let r; try { r = fumeFan(v); } catch { continue; }
    near((1000 * v.E) / (60 * r.q), v.L, 'concentration in the leaving air');
  }
  for (const bad of [{ E: 18, L: 0, K: 4 }]) { let threw = false; try { fumeFan(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
