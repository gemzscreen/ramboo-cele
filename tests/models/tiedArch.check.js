// Stage 3 checks for js/models/tiedArch.js.
import { tiedArch } from '../../js/models/tiedArch.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 40 and 8 m, 30 kN/m, 5 m: 150; 750; 600; 960.4686 kN
  const h = tiedArch({ L: 40, h: 8, w: 30, s: 5 });
  near(h.Th, 150, 'Th', 1e-05); near(h.H, 750, 'H', 1e-05); near(h.C, 960.4686356149273, 'C', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(25, 80), h: u(4, 16), w: u(10, 80), s: u(2, 8) }; let r; try { r = tiedArch(v); } catch { continue; }
    near(Math.atan((4 * v.h) / v.L), Math.atan(r.V / r.H), 'the push runs along the arch at its end');
  }
  for (const bad of [{ L: 40, h: 0, w: 30, s: 5 }]) { let threw = false; try { tiedArch(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
