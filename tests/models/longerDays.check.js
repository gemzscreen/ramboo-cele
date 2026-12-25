// Stage 3 checks for js/models/longerDays.js.
import { longerDays } from '../../js/models/longerDays.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 8(10)(60)/(40 x 10)
  const h = longerDays({ T: 20, t: 10, p: 40 });
  near(h.h, 12, 'h', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { T: u(50, 90), t: u(5, 45), p: u(10, 90) }; let r; try { r = longerDays(v); } catch { continue; }
    used++;
    near(v.p + (v.p / (8 * v.t)) * r.h * (v.T - v.t), 100, 'all of the job is done');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ T: 20, t: 20, p: 40 }]) { let threw = false; try { longerDays(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
