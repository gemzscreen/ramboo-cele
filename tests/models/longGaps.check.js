// Stage 3 checks for js/models/longGaps.js.
import { longGaps } from '../../js/models/longGaps.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 360/e
  const h = longGaps({ q: 360, T: 10 });
  near(h.p, 0.36787944117144233, 'p', 1e-05); near(h.N, 132.43659882171923, 'N', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { q: u(100, 1200), T: u(3, 15) }; let r; try { r = longGaps(v); } catch { continue; }
    used++;
    near(Math.log(v.q / r.N), (v.q * v.T) / 3600, 'mean number in the gap');
    near(longGaps({ q: v.q, T: v.T / 2 }).p ** 2, r.p, 'two halves');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ q: 0, T: 6 }]) { let threw = false; try { longGaps(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
