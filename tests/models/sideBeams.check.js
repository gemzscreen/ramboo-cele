// Stage 3 checks for js/models/sideBeams.js.
import { sideBeams } from '../../js/models/sideBeams.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: EI 800 each; 7680/614 400 = 12.5 mm; 6/0.0008
  const h = sideBeams({ E: 10, b: 120, h: 200, I: 4, L: 4, w: 6 });
  near(h.k, 50, 'k', 1e-05); near(h.d, 12.5, 'd', 1e-05); near(h.s, 7.5, 's', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { E: u(5, 15), b: u(50, 200), h: u(100, 400), I: u(1, 40), L: u(2, 8), w: u(1, 20) }; let r; try { r = sideBeams(v); } catch { continue; }
    used++;
    near((5000 * v.w * (r.k / 100) * v.L ** 4) / (384 * r.A), r.d, 'the steel alone under its share');
    near((r.s * v.b * v.h * v.h) / 6e6, (r.d * 48 * r.B) / (5000 * v.L * v.L), 'moment of the timber from its deflection');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ E: 10, b: 100, h: 0, I: 8, L: 4.5, w: 8 }]) { let threw = false; try { sideBeams(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
