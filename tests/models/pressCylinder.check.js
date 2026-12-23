// Stage 3 checks for js/models/pressCylinder.js.
import { pressCylinder } from '../../js/models/pressCylinder.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 100 mm, 1.5 m, 100 kN, 1.6 GPa, 0.88: 400/(0.01 pi)/1000 = 12.7323954; 12.7323954(1.5)/1.6 = 11.9366207; sqrt(1818181.8) = 1348.39972
  const h = pressCylinder({ d: 100, L: 1.5, F: 100, K: 1.6, s: 0.88 });
  near(h.p, 12.7323954, 'p', 1e-05); near(h.x, 11.9366207, 'x', 1e-05); near(h.c, 1348.39972, 'c', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { d: u(50, 200), L: u(0.5, 3), F: u(20, 300), K: u(1.2, 2.2), s: u(0.8, 1) }; let r; try { r = pressCylinder(v); } catch { continue; }
    const A = (Math.PI * v.d ** 2) / 4; near((r.p * A) / 1000, v.F, 'force'); near((r.p * 1e6) / (r.x / 1000 / v.L), v.K * 1e9, 'modulus from the strain');
  }
  for (const bad of [{ d: 100, L: 1.5, F: 0, K: 1.6, s: 0.88 }]) { let threw = false; try { pressCylinder(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
