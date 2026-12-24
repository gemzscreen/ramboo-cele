// Stage 3 checks for js/models/consolRing.js.
import { consolRing } from '../../js/models/consolRing.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 mm, 20 mm, 90 g, 2.7: 33333.33/2827.433 = 11.78926 mm; e0 = 0.6964597; 0.8 and 2 mm: 0.5268137; 0.1017876/log 2 = 0.3381310
  const h = consolRing({ D: 60, H0: 20, m: 90, G: 2.7, d1: 0.8, d2: 2, s1: 200, s2: 400 });
  near(h.Hs, 11.789255043844097, 'Hs', 1e-05); near(h.e0, 0.6964600329384887, 'e0', 1e-05); near(h.e2, 0.5268140296446397, 'e2', 1e-05); near(h.Cc, 0.3381310947163143, 'Cc', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(55, 75), H0: u(18, 25), m: u(50, 90), G: u(2.6, 2.78), d1: u(0.3, 1), d2: u(1.2, 3), s1: 200, s2: 400 }; let r; try { r = consolRing(v); } catch { continue; }
    near((v.H0 - v.d2) / (1 + r.e2), r.Hs, 'solids do not change');
  }
  for (const bad of [{ D: 60, H0: 20, m: 200, G: 2.7, d1: 0.8, d2: 2, s1: 200, s2: 400 }]) { let threw = false; try { consolRing(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
