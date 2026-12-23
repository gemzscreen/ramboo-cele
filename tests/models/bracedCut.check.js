// Stage 3 checks for js/models/bracedCut.js.
import { bracedCut } from '../../js/models/bracedCut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8 m, struts 1.5 m from the top and 2.5 m from the bottom, 3 m apart, 18, 30°: p = 31.2; load 748.8; b 4; upper = 748.8(1.5)/4 = 280.8; lower 748.8(2.5)/4 = 468
  const h = bracedCut({ H: 8, a: 1.5, c: 2.5, s: 3, g: 18, phi: 30 });
  near(h.p, 31.2, 'p', 1e-05); near(h.upper, 280.8, 'upper', 1e-05); near(h.lower, 468, 'lower', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { H: u(6, 11), a: u(0.8, 2.5), c: u(1, 2.9), s: u(2, 4), g: u(16, 20), phi: u(28, 40) }; let r; try { r = bracedCut(v); } catch { continue; }
    near(r.upper + r.lower, r.p * v.H * v.s, 'sum'); near(r.upper * v.a + r.lower * (v.H - v.c), (r.p * v.s * v.H ** 2) / 2, 'moments about the top');
  }
  for (const bad of [{ H: 8, a: 5, c: 2.5, s: 3, g: 18, phi: 30 }]) { let threw = false; try { bracedCut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
