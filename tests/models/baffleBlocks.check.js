// Stage 3 checks for js/models/baffleBlocks.js.
import { baffleBlocks } from '../../js/models/baffleBlocks.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 4 m^2/s, 0.4 m: 10 m/s; 0.2(sqrt(1 + 800/3.924) - 1); 40.7848 - 23.7402 - 7.2727; 5.49684 - 2.36849
  const h = baffleBlocks({ q: 4, y1: 0.4, y2: 2.2 });
  near(h.ys, 2.662681249241775, 'ys', 1e-05); near(h.F, 9.771872727272722, 'F', 1e-05); near(h.dE, 3.128349382060808, 'dE', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { q: u(4, 6), y1: u(0.3, 0.45), y2: u(1.5, 2.3) }; let r; try { r = baffleBlocks(v); } catch { continue; }
    near(4.905 * r.ys ** 2 + (v.q * v.q) / r.ys, r.M1, 'jump without blocks'); near((v.q * (r.V1 - r.V2)) - 4.905 * (v.y2 ** 2 - v.y1 ** 2), r.F, 'momentum'); if (r.dE <= 0) failures.push('head gained');
  }
  for (const bad of [{ q: 4, y1: 2, y2: 2.2 }]) { let threw = false; try { baffleBlocks(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
