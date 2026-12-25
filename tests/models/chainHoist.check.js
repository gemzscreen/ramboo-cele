// Stage 3 checks for js/models/chainHoist.js.
import { chainHoist } from '../../js/models/chainHoist.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: n = 240/12 = 20: 9810/20, 30 m, 49.05%
  const h = chainHoist({ R: 120, r: 108, W: 1, h: 1.5, F: 1000 });
  near(h.P, 490.5, 'P', 1e-05); near(h.c, 30, 'c', 1e-05); near(h.e, 49.05, 'e', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { R: u(120, 250), r: u(60, 119), W: u(0.1, 5), h: u(0.5, 6), F: u(100, 3000) }; let r; try { r = chainHoist(v); } catch { continue; }
    used++;
    near(r.P * r.c, 9810 * v.W * v.h, 'work');
    near(r.P * v.R + (4905 * v.W) * v.r, 4905 * v.W * v.R, 'moment about the axle');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ R: 100, r: 120, W: 1, h: 1, F: 100 }]) { let threw = false; try { chainHoist(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
