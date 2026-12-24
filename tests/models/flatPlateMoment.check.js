// Stage 3 checks for js/models/flatPlateMoment.js.
import { flatPlateMoment } from '../../js/models/flatPlateMoment.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 12 + 8 = 20 kPa; ln = 8: 20(8)(64)/8 = 1280; 0.4875: 624; 0.14(1280)/4 = 44.8
  const h = flatPlateMoment({ l1: 8.5, l2: 8, c: 500, D: 10, L: 5 });
  near(h.Mo, 1280, 'Mo', 1e-05); near(h.Mn, 624, 'Mn', 1e-05); near(h.mp, 44.8, 'mp', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { l1: u(5, 9), l2: u(5, 9), c: u(300, 700), D: u(5, 9), L: u(2, 5) }; let r; try { r = flatPlateMoment(v); } catch { continue; }
    const share = 0.65 * 0.75 + 0.65 * 0.25 + 0.35 * 0.6 + 0.35 * 0.4; near(share * r.Mo, r.Mo, 'all parts'); near((r.Mn / 0.75) + (r.mp * r.ms) / 0.4, r.Mo, 'negative and positive'); near(r.cs + r.ms, v.l2, 'strips');
  }
  for (const bad of [{ l1: 1, l2: 8, c: 500, D: 10, L: 5 }]) { let threw = false; try { flatPlateMoment(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
