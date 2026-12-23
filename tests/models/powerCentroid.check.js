// Stage 3 checks for js/models/powerCentroid.js.
import { powerCentroid } from '../../js/models/powerCentroid.js';

export function check(rng, runs) {
  const failures = [];
  const near = (a, b, what, tol = 1e-6) => { if (!(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b))) && failures.length < 8) failures.push(`${what}: ${a} vs ${b}`); };
  const u = (lo, hi) => lo + (hi - lo) * rng();
  // Hand-solved: 6, 4, n 2: 8; 4.5; 1.2
  const h = powerCentroid({ b: 6, h: 4, n: 2 });
  near(h.A, 8, 'A', 1e-05); near(h.xc, 4.5, 'xc', 1e-05); near(h.yc, 1.2, 'yc', 1e-05);
  for (let i = 0; i < runs; i++) {
    const v = { b: u(2, 12), h: u(1, 8), n: u(1, 4) }; let r; try { r = powerCentroid(v); } catch { continue; }
    let A = 0; let S = 0; const N = 4000; for (let j = 0; j < N; j++) { const y = v.h * ((j + 0.5) / N) ** v.n; A += y; S += (y * y) / 2; } near(S / A, r.yc, 'strips', 1e-5);
  }
  for (const bad of [{ b: 6, h: 0, n: 2 }]) { let threw = false; try { powerCentroid(bad); } catch { threw = true; } if (!threw) failures.push(`accepted ${JSON.stringify(bad)}`); }
  return failures;
}
