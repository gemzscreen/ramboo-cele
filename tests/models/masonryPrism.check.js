// Stage 3 checks for js/models/masonryPrism.js.
import { masonryPrism } from '../../js/models/masonryPrism.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 400 kN, 200 x 400, 50%, k 1.1, 15 and 16.5 kg: 5; net 10, corrected 11; 10%
  const h = masonryPrism({ P: 400, t: 200, L: 400, net: 50, k: 1.1, Wd: 15, Ws: 16.5 });
  near(h.fg, 5, 'fg', 1e-05); near(h.fm, 11, 'fm', 1e-05); near(h.absorption, 10, 'absorption', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { P: u(200, 700), t: u(100, 200), L: 400, net: u(45, 75), k: u(1, 1.2), Wd: u(8, 18), Ws: u(18.1, 20) }; let r; try { r = masonryPrism(v); } catch { continue; }
    near((r.fm / v.k) * v.net, r.fg * 100, 'net and gross'); near(v.Wd * (1 + r.absorption / 100), v.Ws, 'soaked mass');
  }
  for (const bad of [{ P: 400, t: 200, L: 400, net: 50, k: 1.1, Wd: 15, Ws: 14 }]) { let threw = false; try { masonryPrism(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
