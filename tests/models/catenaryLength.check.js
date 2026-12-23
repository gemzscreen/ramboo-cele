// Stage 3 checks for js/models/catenaryLength.js.
import { catenaryLength } from '../../js/models/catenaryLength.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 60 m, c 50: 100 sinh 0.6 = 63.665358; sag 50(0.18546522) = 9.273261
  const h = catenaryLength({ L: 60, c: 50 });
  near(h.S, 63.665358, 'S', 1e-05); near(h.sag, 9.273261, 'sag', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { L: u(20, 120), c: u(20, 150) }; let r; try { r = catenaryLength(v); } catch { continue; }
    let s = 0; const N = 4000; for (let j = 0; j < N; j++) { const x = -v.L / 2 + ((j + 0.5) * v.L) / N; s += (Math.hypot(1, Math.sinh(x / v.c)) * v.L) / N; } near(s, r.S, 'sum of short pieces', 1e-5); near((r.S / 2) ** 2 + v.c ** 2, (r.sag + v.c) ** 2, 'length and height');
  }
  for (const bad of [{ L: 60, c: 0 }]) { let threw = false; try { catenaryLength(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
