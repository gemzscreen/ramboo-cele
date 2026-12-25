// Stage 3 checks for js/models/whirl.js.
import { whirl } from '../../js/models/whirl.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 0.3 m2/s; 3 m/s; (9 - 0.09)/19.62; 0.6/root of 39.24
  const h = whirl({ r1: 1, V1: 0.3, r2: 100, d: 2 });
  near(h.V2, 3, 'V2', 1e-05); near(h.dip, 454.12844036697, 'dip', 1e-05); near(h.core, 95.7826285221, 'core', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { r1: u(0.5, 2), V1: u(0.1, 0.5), r2: u(50, 250), d: u(0.5, 3) }; let r; try { r = whirl(v); } catch { continue; }
    used++;
    near(r.V2 * v.r2, 1000 * v.V1 * v.r1, 'V r');
    near((r.V2 ** 2) / 19.62 - r.dip / 1000, v.V1 ** 2 / 19.62, 'head');
    near((v.V1 * v.r1 * 2000 / r.core) ** 2 / 19.62, v.d, 'core');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ r1: 0.1, V1: 0.3, r2: 100, d: 2 }]) { let threw = false; try { whirl(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
