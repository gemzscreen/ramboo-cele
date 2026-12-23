// Stage 3 checks for js/models/safeHoursNeeded.js.
import { safeHoursNeeded } from '../../js/models/safeHoursNeeded.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3 injuries in 500,000 h, target 4: 750,000 h, 250,000 more; 150 workers, 8 h: 208.33 days, 209
  const h = safeHoursNeeded({ n: 3, H: 500, F: 4, w: 150, d: 8 });
  near(h.now, 6, 'now', 1e-05); near(h.more, 250, 'more', 1e-05); near(h.days, 209, 'days', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { n: Math.round(u(1, 8)), H: u(100, 900), F: u(2, 8), w: Math.round(u(50, 400)), d: 8 }; let r; try { r = safeHoursNeeded(v); } catch { continue; }
    const rate = (days) => (v.n * 1e6) / (1000 * v.H + days * v.w * v.d); if (rate(r.days) > v.F + 1e-9 || rate(r.days - 1) <= v.F - 1e-9) failures.push('not the least number of days');
  }
  for (const bad of [{ n: 1, H: 900, F: 4, w: 150, d: 8 }]) { let threw = false; try { safeHoursNeeded(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
