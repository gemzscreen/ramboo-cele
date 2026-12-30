// Stage 3 checks for js/models/dryWeights.js.
import { dryWeights } from '../../js/models/dryWeights.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 14 and 17.5, 17.28, 8%, 75%: 16; 100(17.5)(2)/(16(3.5)) = 62.5; 91.4286; 245/14.875 = 16.4706
  const h = dryWeights({ a: 14, b: 17.5, g: 17.28, w: 8, D: 75 });
  near(h.R, 62.5, 'R', 1e-05); near(h.C, 91.42857142857143, 'C', 1e-05); near(h.t, 16.470588235294116, 't', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { a: u(13, 15), b: u(16, 19), g: u(15, 20), w: u(3, 14), D: u(50, 90) }; let r; try { r = dryWeights(v); } catch { continue; }
    const e = (x) => (9.81 * 2.65) / x - 1; near(r.R / 100, (e(v.a) - e(r.d)) / (e(v.a) - e(v.b)), 'from void ratios'); near(v.D / 100, (e(v.a) - e(r.t)) / (e(v.a) - e(v.b)), 'wanted state');
  }
  for (const bad of [{ a: 18, b: 17.5, g: 17.28, w: 8, D: 75 }]) { let threw = false; try { dryWeights(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
