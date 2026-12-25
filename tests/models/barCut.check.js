// Stage 3 checks for js/models/barCut.js.
import { barCut } from '../../js/models/barCut.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 240; root of 270/30 = 3; 2(3.45)
  const h = barCut({ L: 8, w: 30, R: 105, d: 450, q: 20 });
  near(h.M, 240, 'M', 1e-05); near(h.x, 1, 'x', 1e-05); near(h.l, 6.9, 'l', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { L: u(6, 12), w: u(30, 80), R: u(50, 130), d: u(300, 800), q: u(12, 32) }; let r; try { r = barCut(v); } catch { continue; }
    used++;
    near((v.w * r.x * (v.L - r.x)) / 2, v.R, 'moment at the cutoff point');
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ L: 5, w: 20, R: 100, d: 500, q: 25 }]) { let threw = false; try { barCut(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
