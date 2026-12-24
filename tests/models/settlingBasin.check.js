// Stage 3 checks for js/models/settlingBasin.js.
import { settlingBasin } from '../../js/models/settlingBasin.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 7200 m3/day, 30 x 8 x 3 m: 720 m3 in 2.4 h; 30 m/day; Stokes with 2.65 and 0.9: 18.62167 thousandths of a mm
  const h = settlingBasin({ Q: 7200, L: 30, W: 8, y: 3, S: 2.65, nu: 0.9 });
  near(h.t, 2.4, 't', 1e-05); near(h.v, 30, 'v', 1e-05); near(h.d, 0.0186416687933705, 'd', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { Q: u(3000, 20000), L: u(20, 50), W: u(5, 12), y: u(2, 4), S: u(1.1, 2.7), nu: u(0.8, 1.1) }; let r; try { r = settlingBasin(v); } catch { continue; }
    near((v.y / r.v) * 24, r.t, 'a grain that starts at the top lands at the end');
  }
  for (const bad of [{ Q: 7200, L: 30, W: 8, y: 3, S: 1, nu: 0.9 }]) { let threw = false; try { settlingBasin(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
