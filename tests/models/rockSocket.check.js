// Stage 3 checks for js/models/rockSocket.js.
import { rockSocket } from '../../js/models/rockSocket.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 500 pi of 1000 pi; 500 pi/(pi/4); 1000 pi/(250 pi)
  const h = rockSocket({ P: 3141.592653589793, D: 1, l: 2, f: 250 });
  near(h.R, 1570.7963267948967, 'R', 1e-05); near(h.p, 2000, 'p', 1e-05); near(h.x, 4, 'x', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { P: u(4000, 9000), D: u(0.6, 1.2), l: u(1, 3), f: u(200, 350) }; let r; try { r = rockSocket(v); } catch { continue; }
    used++;
    near(r.R + (r.p * Math.PI * v.D * v.D) / 4, v.P, 'sides and base');
    near(r.x / v.l, v.P / r.R, 'load in proportion to the depth');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ P: 1000, D: 1, l: 3, f: 400 }]) { let threw = false; try { rockSocket(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
