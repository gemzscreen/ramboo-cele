// Stage 3 checks for js/models/chordOffset.js.
import { chordOffset } from '../../js/models/chordOffset.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: R = 100, C = 160: center 60 below; M = 40; x = 28: 96 - 60 = 36
  const h = chordOffset({ R: 100, C: 160, x: 28 });
  near(h.M, 40, 'M', 1e-05); near(h.y, 36, 'y', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { R: u(80, 400), C: u(30, 120), x: u(1, 14) }; let r; try { r = chordOffset(v); } catch { continue; }
    near(v.x ** 2 + (r.y + r.b) ** 2, v.R ** 2, 'on the circle');
  }
  for (const bad of [{ R: 100, C: 160, x: 80 }]) { let threw = false; try { chordOffset(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
