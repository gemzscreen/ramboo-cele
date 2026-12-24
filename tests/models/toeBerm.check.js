// Stage 3 checks for js/models/toeBerm.js.
import { toeBerm } from '../../js/models/toeBerm.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 20 kPa, 10 m, 90 degrees: 1000 pi = 3141.593; 500 x 5 = 2500: 1.256637; 1.5: (2500 - 2094.395)/8 = 50.70061; 50 x 6: 3141.593/2800
  const h = toeBerm({ c: 20, r: 10, a: 90, W: 500, d: 5, b: 8, F: 1.5, q: 50, s: 6 });
  near(h.F0, 1.2566370614359172, 'F0', 1e-05); near(h.Wb, 50.70061220085057, 'Wb', 1e-05); near(h.Fq, 1.121997376282069, 'Fq', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { c: u(15, 25), r: u(8, 12), a: u(70, 100), W: u(700, 900), d: u(4, 5), b: u(4, 8), F: 1.7, q: u(20, 80), s: u(4, 8) }; let r; try { r = toeBerm(v); } catch { continue; }
    near(r.R / (r.D - r.Wb * v.b), v.F, 'safety with the berm'); if (r.Fq >= r.F0) failures.push('the load must not help');
  }
  for (const bad of [{ c: 60, r: 10, a: 90, W: 500, d: 5, b: 8, F: 1.5, q: 50, s: 6 }]) { let threw = false; try { toeBerm(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
