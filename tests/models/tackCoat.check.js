// Stage 3 checks for js/models/tackCoat.js.
import { tackCoat } from '../../js/models/tackCoat.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7 m, 2 km, 0.18, 60, 1: 4200; 8400; 0.6
  const h = tackCoat({ W: 7, L: 2, q: 0.18, s: 60, k: 1 });
  near(h.E, 4200, 'E', 1e-05); near(h.mix, 8400, 'mix', 1e-05); near(h.rate, 0.6, 'rate', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { W: u(3, 14), L: u(0.5, 6), q: u(0.1, 0.4), s: u(50, 68), k: u(0, 1) }; let r; try { r = tackCoat(v); } catch { continue; }
    near((r.mix / (1 + v.k)) * (v.s / 100), 1000 * v.W * v.L * v.q, 'residue on the road');
  }
  for (const bad of [{ W: 7, L: 2, q: 0.18, s: 0, k: 1 }]) { let threw = false; try { tackCoat(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
