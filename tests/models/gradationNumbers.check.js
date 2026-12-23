// Stage 3 checks for js/models/gradationNumbers.js.
import { gradationNumbers } from '../../js/models/gradationNumbers.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.25, 1.2, 5.5 mm; 55% and 3% passing: Cu = 22; Cc = 1.44/1.375 = 1.0472727; gravel 45/97 = 46.391753%; SW; k = 1.2(0.0625) = 0.075.
  const h = gradationNumbers({ D10: 0.25, D30: 1.2, D60: 5.5, F4: 55, F200: 3, C: 1.2 }); near(h.k, 0.075, 'k');
  near(h.Cu, 22, 'Cu'); near(h.Cc, 1.0472727, 'Cc'); near(h.gravel, 46.391753, 'gravel'); if (h.symbol !== 'SW') throw new Error('symbol');
  for (let i = 0; i < runs; i++) {
    const D10 = u(0.1, 0.5); const D30 = D10 * u(1.5, 8); const v = { D10, D30, D60: D30 * u(1.2, 8), F4: u(30, 95), F200: u(1, 4.9), C: u(0.8, 1.5) }; const r = gradationNumbers(v);
    near((Math.sqrt(r.k / v.C) * r.Cu), v.D60, 'size back from k'); near(r.Cc / r.Cu, (v.D30 / v.D60) ** 2, 'Cc over Cu'); near((r.gravel * (100 - v.F200)) / 100 + v.F4, 100, 'gravel share');
  }
  for (const bad of [{ D10: 2, D30: 1.2, D60: 5.5, F4: 55, F200: 3, C: 1 }]) { let threw = false; try { gradationNumbers(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
