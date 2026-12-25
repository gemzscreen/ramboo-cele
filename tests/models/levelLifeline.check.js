// Stage 3 checks for js/models/levelLifeline.js.
import { levelLifeline } from '../../js/models/levelLifeline.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 3-4-5: 6(5)/6 = 5
  const h = levelLifeline({ L: 8, s: 3, F: 6 });
  near(h.l, 5, 'l', 1e-05); near(h.T, 5, 'T', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { L: u(4, 20), s: u(0.3, 2), F: u(2, 10) }; let r; try { r = levelLifeline(v); } catch { continue; }
    used++;
    near(2 * r.T * Math.sin(Math.atan2(v.s, v.L / 2)), v.F, 'balance');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ L: 10, s: 0, F: 6 }]) { let threw = false; try { levelLifeline(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
