// Stage 3 checks for js/models/roofSheets.js.
import { roofSheets } from '../../js/models/roofSheets.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 1 x 10 m with laps 100 and 150: 0.9(9.85) = 8.865 m2; 300 m2 + 5% = 315: 35.53, so 36
  const h = roofSheets({ A: 300, w: 1, l: 10, s: 100, e: 150, p: 5 });
  near(h.a, 8.865, 'a', 1e-05); near(h.n, 36, 'n', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { A: u(100, 900), w: 1, l: u(8, 15), s: u(75, 120), e: u(100, 200), p: u(0, 10) }; let r; try { r = roofSheets(v); } catch { continue; }
    if (r.n * r.a < v.A * (1 + v.p / 100) - 1e-6 || (r.n - 1) * r.a >= v.A * (1 + v.p / 100) + 1e-6) failures.push('number of rolls');
  }
  for (const bad of [{ A: 300, w: 1, l: 10, s: 1000, e: 150, p: 5 }]) { let threw = false; try { roofSheets(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
