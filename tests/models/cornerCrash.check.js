// Stage 3 checks for js/models/cornerCrash.js.
import { cornerCrash } from '../../js/models/cornerCrash.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1000 kg at 60 and 2000 kg at 40: 60 000 and 80 000: 100 000/3000
  const h = cornerCrash({ m1: 1000, v1: 60, m2: 2000, v2: 40 });
  near(h.V, 33.333333333333336, 'V', 1e-05); near(h.q, 53.13010235415598, 'q', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { m1: u(800, 3000), v1: u(20, 80), m2: u(800, 9000), v2: u(20, 80) }; let r; try { r = cornerCrash(v); } catch { continue; }
    near((v.m1 + v.m2) * r.V * Math.cos((r.q * Math.PI) / 180), r.x, 'momentum along'); if (r.lost <= 0 || r.lost >= 100) failures.push('energy');
  }
  for (const bad of [{ m1: 0, v1: 60, m2: 2000, v2: 40 }]) { let threw = false; try { cornerCrash(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
