// Stage 3 checks for js/models/laneCreep.js.
import { laneCreep } from '../../js/models/laneCreep.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 18 m, 3 m, 3 m of water: 6 + 6 = 12 m; 4; for 5: 2.4 m; (15 - 6)/2 = 4.5 m
  const h = laneCreep({ b: 18, d: 3, h: 3, C: 5 });
  near(h.W, 12, 'W', 1e-05); near(h.R, 4, 'R', 1e-05); near(h.hm, 2.4, 'hm', 1e-05); near(h.dn, 4.5, 'dn', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(8, 40), d: u(1, 8), h: u(1, 8), C: u(3, 8) }; let r; try { r = laneCreep(v); } catch { continue; }
    if (r.dn > 0) near(laneCreep({ ...v, d: r.dn }).R, v.C, 'ratio with the longer pile');
  }
  for (const bad of [{ b: 18, d: 3, h: 0, C: 5 }]) { let threw = false; try { laneCreep(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
