// Stage 3 checks for js/models/sightedHeight.js.
import { sightedHeight } from '../../js/models/sightedHeight.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // By hand: 40 m, 45° up, 2° down: 40 + 1.39683 = 41.39683 m; one minute: 40,000·0.000290888·2 = 23.271 mm
  const h = sightedHeight({ D: 40, a: 45, b: 2, m: 1 }); near(h.h, 41.396831, 'height'); near(h.off, 23.27106, 'error', 1e-6);
  for (let i = 0; i < runs; i++) { const v = { D: u(20, 150), a: u(5, 60), b: u(0, 10), m: 0.1 }; const r = sightedHeight(v); near(1000 * (sightedHeight({ ...v, a: v.a + 0.1 / 60 }).h - r.h), r.off, 'error', 1e-3); }
  let threw = false; try { sightedHeight({ D: 40, a: 90, b: 2, m: 1 }); } catch { threw = true; } if (!threw) failures.push('accepted bad input');
  return failures;
}
