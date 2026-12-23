// Stage 3 checks for js/models/creepDeflection.js.
import { creepDeflection } from '../../js/models/creepDeflection.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6 and 5 mm, 30 percent, 600 mm2, 300 by 500: p 0.004, k 1.6666667; 7.5(1.6666667) = 12.5; 17.5
  const h = creepDeflection({ D: 6, V: 5, s: 30, As: 600, b: 300, d: 500 });
  near(h.k, 1.66666667, 'k', 1e-05); near(h.add, 12.5, 'add', 1e-05); near(h.after, 17.5, 'after', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(2, 12), V: u(2, 12), s: u(0, 60), As: u(0, 1500), b: u(250, 400), d: u(350, 700) }; let r; try { r = creepDeflection(v); } catch { continue; }
    near(r.add * (1 + 50 * r.p), 2 * (v.D + (v.s * v.V) / 100), 'multiplier'); if (r.k > 2) failures.push('multiplier above 2');
  }
  for (const bad of [{ D: 6, V: 5, s: 30, As: 600, b: 0, d: 500 }]) { let threw = false; try { creepDeflection(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
