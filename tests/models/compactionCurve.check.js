// Study compaction curve: peak, target range and phase relations.
import { compactionCurve } from '../../js/models/compactionCurve.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: wopt = 16, Gs = 2.7: e = 0.432/0.85 = 0.5082353, peak 26.487/1.5082353 = 17.561583; at 4% dry of the peak, less 5%: 16.683504; 95% is reached from 12% to 20%.
  const h = compactionCurve({ w: 12, wopt: 16, Gs: 2.7, RC: 95 });
  near(h.max, 17.561583, 'peak'); near(h.dry, 16.683504, 'dry'); near(h.low, 12, 'low'); near(h.high, 20, 'high');
  for (let i = 0; i < runs; i++) {
    const v = { wopt: u(9, 22), Gs: u(2.6, 2.8), RC: u(90, 99) }; v.w = Math.max(4, v.wopt + u(-5, 5)); const r = compactionCurve(v);
    // Volumes for 1 kN of solids.
    const solids = 1 / (v.Gs * 9.81); const all = 1 / r.dry; near(r.S, (100 * (v.w / 100 / 9.81)) / (all - solids), 'saturation'); if (r.S > 100) failures.push('more than saturated');
    near(r.at(r.low), r.target, 'dry side'); near(r.at(r.high), r.target, 'wet side'); if (r.dry > r.max + 1e-9) failures.push('above the peak');
  }
  let threw = false; try { compactionCurve({ w: 40, wopt: 10, Gs: 2.7, RC: 95 }); } catch { threw = true; } if (!threw) failures.push('accepts a point off the curve');
  return failures;
}
