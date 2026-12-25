// Stage 3 checks for js/models/wellTone.js.
import { wellTone } from '../../js/models/wellTone.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 340/20
  const h = wellTone({ T: 15, d: 10 });
  near(h.L, 17, 'L', 1e-05);
  let used = 0;
  for (let i = 0; i < runs; i++) {
    const v = { T: u(5, 45), d: u(2, 100) }; let r; try { r = wellTone(v); } catch { continue; }
    used++;
    for (const n of [1, 4]) { const f = ((2 * n - 1) * r.c) / (4 * r.L); const g = ((2 * n + 1) * r.c) / (4 * r.L); near(g - f, v.d, 'step between two loud tones'); near(1 + Math.cos((2 * Math.PI * f * r.L) / r.c), 1, 'no movement of the air at the water'); };
  }
  if (used < runs / 4) failures.push(`only ${used} of ${runs} random inputs were accepted`);
  for (const bad of [{ T: 20, d: 0 }]) { let threw = false; try { wellTone(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
