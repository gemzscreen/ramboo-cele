// Stage 3 checks for js/models/spiralBar.js.
import { spiralBar } from '../../js/models/spiralBar.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: d 400, pitch 50, 3 m: 60 turns of 1.257631 m and 3 of 1.256637: 79.22779 m
  const h = spiralBar({ D: 490, c: 40, b: 10, s: 50, H: 3, t: 3 });
  near(h.n, 60, 'n', 1e-05); near(h.l, 79.22779437107275, 'l', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { D: u(350, 800), c: 40, b: 10, s: u(40, 80), H: u(2.5, 5), t: 3 }; let r; try { r = spiralBar(v); } catch { continue; }
    let l = 0; const k = 2000; const T = 2 * Math.PI * r.n; for (let i = 0; i < k; i++) l += (Math.hypot(r.d / 2, v.s / (2 * Math.PI)) * T) / k; near(l / 1000 + (v.t * Math.PI * r.d) / 1000, r.l, 'along the curve');
  }
  for (const bad of [{ D: 80, c: 40, b: 10, s: 50, H: 3, t: 3 }]) { let threw = false; try { spiralBar(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
