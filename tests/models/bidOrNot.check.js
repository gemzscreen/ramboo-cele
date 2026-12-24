// Stage 3 checks for js/models/bidOrNot.js.
import { bidOrNot } from '../../js/models/bidOrNot.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 150; 30%; 70%; 2400 and 600: 1680 - 180 = 1500; 450 - 150 = 300
  const h = bidOrNot({ B: 150, w: 30, g: 70, G: 2400, L: 600 });
  near(h.J, 1500, 'J', 1e-05); near(h.E, 300, 'E', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { B: u(50, 200), w: u(20, 50), g: u(55, 90), G: u(1500, 5000), L: u(300, 2000) }; let r; try { r = bidOrNot(v); } catch { continue; }
    const a = (v.w * v.g) / 1e4; const b = (v.w * (100 - v.g)) / 1e4; near(a * (v.G - v.B) - b * (v.L + v.B) - (1 - a - b) * v.B, r.E, 'three ends of the tree');
  }
  for (const bad of [{ B: 150, w: 130, g: 70, G: 2400, L: 600 }]) { let threw = false; try { bidOrNot(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
