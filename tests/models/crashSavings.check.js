// Stage 3 checks for js/models/crashSavings.js.
import { crashSavings } from '../../js/models/crashSavings.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 25, 30% and 20%, 12%: 44%; 28; 12.32
  const h = crashSavings({ N: 25, a: 30, b: 20, g: 12 });
  near(h.both, 44, 'both', 1e-05); near(h.saved, 12.32, 'saved', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { N: u(10, 60), a: u(10, 50), b: u(10, 40), g: u(0, 40) }; let r; try { r = crashSavings(v); } catch { continue; }
    near(r.grown - r.saved, r.grown * (1 - v.a / 100) * (1 - v.b / 100), 'crashes left'); near(r.both, v.a + v.b - (v.a * v.b) / 100, 'overlap');
  }
  for (const bad of [{ N: 25, a: 130, b: 20, g: 12 }]) { let threw = false; try { crashSavings(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
